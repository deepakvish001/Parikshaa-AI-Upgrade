## Samasya

**Turn ki har call ko jawab do, us call ko bhi jiska tool hai hi nahi.**

```text
Input
1
{"tools": {"room_status": "clean", "book_taxi": "Taxi at 18:30"}, "calls": [{"id": "c1", "tool": "book_taxi", "args": {"time": "18:30"}}, {"id": "c2", "tool": "check_minibar", "args": {"room": "204"}}]}

Output
{"answers": [{"id": "c1", "ok": true, "result": "Taxi at 18:30"}, {"did_you_mean": null, "error": "unknown_tool", "id": "c2", "ok": false, "tools": ["book_taxi", "room_status"]}], "ran": ["book_taxi"]}
```

Taxi wala tool chalta hai. `check_minibar` table ke kisi naam jaisa nahi hai, isliye sujhaav khaali hai aur dono asli naam list mein hain.

## Samasya samjho

- Anjaan naam aam baat hai: model naam mila deta hai, ya koi kaam ka naam khud bana leta hai.
- Error model ke liye ek jawab hai. List saath ho to agli koshish aksar sahi hoti hai.
- Milta julta naam sirf ishaara hai. Use chalana tumhara andaaza hoga, model ki maang nahi.

> **Note:** In errors ko apne logs mein gino. Agar bahut se guests ki wajah se model `check_minibar` maangta hai, to hotel ne bata diya ki agla tool kaunsa banana hai.

## Hal tak pahuncho

### Example 1: ek guest jo der tak sona chahta hai

Table mein `late_checkout` hai. Model `Late Checkout` maangta hai. Exact lookup fail hota hai. Capitals aur signs ke bina dono naam `latecheckout` hain, isliye jawab kehta hai "kya matlab `late_checkout` tha", aur hotel mein kuch nahi badla.

**Kyun ye example?** Ye do sawaalon ko alag rakhta hai: kya ye chal sakta hai, aur matlab kya ho sakta tha.

### Brute force

Har anjaan call ka naam har tool se letter by letter milao, signs chhodkar. Chhoti table ke liye ye sahi hai, par wahi safai baar baar hoti hai.

### Optimal

Table ka har naam ek baar saaf karo aur saaf naam se asli naam tak ek dict rakho. Tool chalega ya nahi, ye exact table tay karti hai. Jab nahi chalta, tabhi sujhaav ke liye doosra dict dekho, sorted naam jodo, aur aage badho.

## Code likho

Input padho, `answer_turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + c) per case, plus the size of the answers hai aur extra space O(n) hai.

Aam galti: Lookup ko exception ke saath fail hone dena. Tab ek galat naam usi turn ki achhi calls ko bhi phenk deta hai, aur guest ko kuch nahi dikhta.

**Anjaan tool bhi ek jawab hai, crash nahi.**
