## Samasya

**Har list ke liye batao ki bina line dohraaye ek walk saare listed poles se guzar sakta hai ya nahi.**

```text
Input       Output
6 2         YES
1 1 2 3 3   NO
3 4 2 3
3 4 5 6
```

Pehli list me sabse gehra pole 4 hai. Usse sabse door listed pole 3 hai, teen lines door. Pole 2, pole 4 se ek line aur pole 3 se do lines door hai, to wo beech me hai.

## Samasya samjho

- Tree me bina line dohraaye walk apne do ends ke beech ka ekmatr route hai.
- Isliye sawaal ye hai ki kya saare listed poles ek route par hain.
- Route tree ke upar ja kar phir neeche aa sakta hai.

> **Note:** Sabse chhote aise route ke ends listed poles hi hote hain.

## Hal tak pahuncho

### Example 1: meeting point ke upar wala pole

Chain 1, 2, 3 lo aur pole 3 ke neeche do bachche 4 aur 5. List 4, 5 theek hai. Ab pole 1 jodo. Pole 1 dono ends ka ancestor hai, par 4 se 5 ka route pole 3 par mud jaata hai aur wahan jaata hi nahi, to jawab NO hai.

**Kyun ye example?** Kisi end ke upar hona kaafi nahi. Pole dono ends ke beech hona chahiye.

### Brute force

Listed poles ki har jodi ko ends maan kar route chalo. Hazaaron poles wali list me lakhon jodiyan hain, aur har ek hazaaron steps ka walk.

### Optimal

Ek route par depth pehle top pole tak ghatti hai aur phir badhti hai, to sabse badi depth kisi end par hoti hai. Isliye sabse gehra listed pole end a hai. a se sabse door wala listed pole doosra end b hai. Pole x route a se b par tabhi hai jab dist(a, x) + dist(x, b) = dist(a, b). Doori depths aur lowest common ancestor se O(log n) me milti hai.

## Code likho

Input padho, `onOneRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:all-reported-poles-on-one-walk-run]]

Time complexity O((n + K) log n), K is the total length of the lists hai aur extra space O(n log n) hai.

Aam galti: do sabse gehre poles ko ends maanna. Wo ek hi taraf paas paas ho sakte hain.

**Tree par "ye sab ek path par hain?" ke liye do ends aur ek doori test kaafi hai.**
