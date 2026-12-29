## Samasya

**Batch ko aise load karna ki cut aur dobara run kabhi kisi line ka paisa do baar na dein aur use khoyein bhi nahi.**

```text
Input
1
{"start": {"W1": 480}, "batches": [{"batch": "OT-7", "lines": [{"worker": "W1", "minutes": 60}, {"worker": "W2", "minutes": 90}, {"worker": "W1", "minutes": 30}]}], "runs": [{"batch": 0, "cut": null}, {"batch": 0, "cut": null}]}

Output
{"W1": 570, "W2": 90}
```

Pehla run `W1` ko 570 aur `W2` ko 90 tak laata hai, aur doosra run kuch nahi jodta.

## Samasya samjho

- Value ko do baar set karna nuksaan nahi karta, do baar jodna karta hai. Ye loader jodta hai.
- Line apne batch aur apni jagah se pehchani jaati hai, apne likhe se nahi.
- Cut kinhi do writes ke beech aa sakta hai, ek write ke andar kabhi nahi.

> **Note:** Asli database mein "poora ya bilkul nahi" wala write transaction hai. Kai loaders har line ko apni key par bhi rakhte hain aur total lines se nikaalte hain, tab kuch bhi do baar judta hi nahi.

## Hal tak pahuncho

### Example 1: teen lines ka batch, ek write ke baad cut

Write 1 `W1` ke 60 aur note "1 line ho gayi" save karta hai. Bijli jaati hai. Agla run note padhta hai, doosri line se shuru karta hai, aur total aur "2 lines ho gayi" ek saath likhta hai, phir "3 lines ho gayi".

**Kyun ye example?** Har pal note aur totals ek hi kahani kehte hain, isliye agla run note par bharosa kar sakta hai.

### Brute force

Sahi jawab bahar se nikaalo: har batch ek baar, pehle totals ke upar. Loader ke test ke liye achha hai, par loader pehle totals par wapas nahi ja sakta, kyunki beech mein doosre batches aa chuke hain.

### Optimal

Is batch ka note padho, na ho to 0. Us line se aage worker ka total padho, aur naya total aur note ek hi write mein likho.

## Code likho

Input padho, `load` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(lines) per run hai aur extra space O(1) keys per batch hai.

Aam galti: Ant mein sirf "batch khatam" likhna. Isse doosra poora run rukta hai, par cut ke baad note hota hi nahi, aur cut se pehle ki lines ka paisa phir milta hai.

**Kaam aur uska note, dono ek hi write mein.**
