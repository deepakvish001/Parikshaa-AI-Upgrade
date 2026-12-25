## Samasya

**Har karkhane ke liye wo din gino jinme khuli galiyan use karkhane 1 se jodti hain.**

```text
Input     Output
4 3 5     5 3 2 0
1 2 1 3
2 3 2 5
3 4 4 4
```

Gali 1-2 din 3 ke baad band hai, to din 4 se hall akela hai. Karkhane 2 ko din 1 se 3 milte hain, karkhane 3 ko din 2 aur 3, aur karkhane 4 tak sona kabhi nahi pahunchta.

## Samasya samjho

- Har din alag hai: connection ek hi din ke andar dekha jaata hai.
- Gali dobara aa sakti hai, aur galiyan gol chakkar bana sakti hain.
- Jawab saare karkhanon ka chahiye, kuch chune hue pairs ka nahi.

> **Note:** Har gali bas ek lagataar hisse me khulti hai, aur sab galiyan shuru se pata hain.

## Hal tak pahuncho

### Example 1: merge se pehle jama hua credit

Maano din 1 par hall akela hai, to use credit 1 milta hai. Din 2 par karkhana 2 uske neeche judta hai, aur 2 ka credit 0 minus 1, yaani -1 rakhte hain. Din hall par 1 aur jodta hai, ab 2. Merge undo karne par karkhane 2 me 2 judta hai, yaani 1. Sahi hai: ek din.

**Kyun ye example?** Isse dikhta hai ki merge par root ka purana credit kyun ghataya jaata hai: wo din naye member tak nahi pahunchne chahiye.

### Brute force

Har din hall se search karo. Ye 30000 din guna lagbhag 60000 ka kaam hai.

### Optimal

Har gali ko uske dinon ko dhakne wale O(log D) segment tree nodes par rakho. Tree par ek union-find ke saath chalo jo size se jodta hai aur path compress nahi karta, taaki har merge undo ho sake. Leaf par hall ke root ke credit me 1 jodo. Karkhane ke din uske root tak ke raaste ke credits ka jod hain, aur merge aur undo ke do niyam ise sach rakhte hain. Aakhir me har karkhana khud apna root hota hai.

## Code likho

Input padho, `reachDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:guild-hall-gold-messenger-days-run]]

Time complexity O((m log D + D) log n) hai aur extra space O(n + m log D) hai.

Aam galti: path compression lagana, jisse merge undo nahi ho pata.

**Jo group baad me tootega, uske sab par kuch jodna ho to root par jodo aur undo par hisaab barabar karo.**
