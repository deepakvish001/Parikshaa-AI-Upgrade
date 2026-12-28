## Samasya

**Text ko un marks par sentences mein kaato jo sach mein end hain, aur har ek ke words gino.**

```text
Input                                                                 Output
1                                                                     4 5 6 1 1
2 rs tbsp
Paneer Rs. 90.50 ka hai. Kya 2 tbsp. ghee kaafi hai? Haan\u0964 Bas
```

Sirf `hai` ke baad ka dot, `?` aur danda ends hain. Unse 5, 6 aur 1 words milte hain, aur ant mein bacha `Bas` 1 aur deta hai.

## Samasya samjho

- `!!` ya `...` jaisa run ek end hai, kai nahi.
- Short form dot se pehle ke letters ka poora tukda hona chahiye, isliye `Doors.` matlab `Rs.` nahi.
- Bina word wala sentence nahi gina jaata.

> **Note:** Short forms ki list hamesha ek andaaza hai. `10 min.` sach mein sentence khatam kar sakta hai, aur ye rule use nahi dekh sakta.

## Hal tak pahuncho

### Example 1: fridge par laga note

Text `Dahi 1.5 kg lo. Rs. 60 do`, short form `rs`. `1.5` ke dot ke dono taraf digits hain: chhodo. `lo` ke baad end hai: 4 words. `Rs` ke baad short form hai: chhodo. Baaki, `Rs. 60 do`, mein 3 words hain.

**Kyun ye example?** Isme teeno tarah ke dot hain aur aakhri sentence bina mark ka hai.

### Brute force

Ek ek letter chalo aur har dot ko saare 50 short forms se milao. Chalta hai, par lamba hai, aur look-up dohrata hai.

### Optimal

Run se run par koodo. Akele dot ke dono padosi dekho, phir letters par left jao aur us tukde ko set mein dekho. Sachche end par pichhle cut se ab tak ka text rakho aur run ke paar badho. Ant mein bacha hua bhi rakho. Phir har hisse ko spaces par todo aur letter ya digit wale tukde gino. Har letter tay ginti ki baar hi dekha jaata hai.

## Code likho

Input padho, `sentence_lengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Har dot par todna aur baad mein tukde jodna. Tab tak padosiyon ki jaankari ja chuki hoti hai.

**Pehle tay karo kaunse marks end hain, uske baad hi words gino.**
