## Samasya

**Wo saari starts batao jahan se length L ke agle k tukde theek wahi codes hon, kisi bhi kram me.**

```text
Input        Output
inkredinkx   2
2 3          1 4
ink red
```

Position 1 par ink aur red hai, aur position 4 par red aur ink. Dono me har code ek baar hai.

## Samasya samjho

- Har code ki length L same hai, isliye tukde tay jagahon par katte hain.
- List me do baar wala code jode hue text me bhi do baar aana chahiye.
- Good starts overlap kar sakti hain.

> **Note:** Codes ke saare kram aazmana bekaar hai; kram nahi, sirf ginti matter karti hai.

## Hal tak pahuncho

### Example 1: jo window ko chhota karna padta hai

Codes ab, ab aur cd hain. Patti abababcd ke tukde ab, ab, ab, cd bante hain. Teesra ab ek zyada hai, to pehla bahar jaata hai. Phir cd se teen tukde match hote hain, aur start position 3 hai.

**Kyun ye example?** Isse dikhta hai ki poora dobara shuru karne ki zaroorat nahi, sirf sabse purani copy nikaalni hai.

### Brute force

Har start par k tukde kaato, sort karo aur sorted codes se milaao. 100000 starts me har ek par karib k log k kharch hai, bade k par bahut slow.

### Optimal

Jin starts me L ke multiple ka fark ho wo same tukde dekhti hain, isliye sirf L alag kataav hain. Har kataav me tukdon par window chalao aur andar ke har code ki ginti rakho. Tukda code na ho to window khaali ho jaati hai. Koi code list se zyada baar aa jaaye to theek hone tak baayein se tukde hatao. Window me theek k tukde hon to uska left end good start hai. Har tukda ek baar andar aur ek baar bahar aata hai, to ek kataav linear hai. Aakhir me starts sort karo. Interviewer aage hashing ya trie se tukde tez milaane ke baare me pooch sakta hai.

## Code likho

Input padho, `joinedStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-joined-shelf-words-win-run]]

Time complexity O(n · L) hai aur extra space O(k · L) hai.

Aam galti: codes ko set maanna, ya anjaan tukde ke baad window bachaye rakhna.

**Tay word length problem ko L sliding windows me badal deti hai.**
