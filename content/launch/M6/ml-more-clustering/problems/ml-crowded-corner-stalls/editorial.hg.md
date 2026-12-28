## Samasya

**Har stall ko bheed wala, kinare wala ya akela batao, aur gino ki ek stall ki khabar kitne stalls tak jaati hai.**

```text
Input     Output
2         BCCCCBN 0
7 1 3 0   CCBB 0
0 0
1 0
2 0
3 0
4 0
5 0
9 9
4 5 3 3
0 0
3 4
-3 -4
6 8
```

Case 1 mein andar ka har stall khud ko aur dono taraf ek ek ko dekhta hai, kul 3. Dono sire 2 dekhte hain par bheed wale ko chhoote hain. Aakhri stall sirf khud ko dekhta hai.

## Samasya samjho

- Theek `eps` ki distance bhi paas hi maani jaati hai.
- Stall khud apni ginti mein shaamil hai.
- Pahunch do tarfa nahi hai: bheed wala kinare wale tak pahunchta hai, ulta kabhi nahi.

> **Note:** Kinare wala stall do bheedon ke beech ho sakta hai. Wo dono circles mein hai, phir bhi unhe jodta nahi.

## Hal tak pahuncho

### Example 1: ek line mein paanch stalls

Stalls 0, 1, 2, 4, 5 par, `eps` 1 aur `need` 3. Ginti 2, 3, 2, 2, 2 hai. Sirf 1 wala stall bheed wala hai, 0 aur 2 kinare par, 4 aur 5 akele. 1 wale stall se khabar 3 stalls tak jaati hai.

**Kyun ye example?** Stalls 4 aur 5 ek doosre ke paas hain, yaani akela hone ka matlab ye nahi ki koi neighbour nahi.

### Brute force

Saare pairs par poore chakkar lagao jab tak koi naya stall khabar na sune. Lambi chain par har chakkar sirf ek step badhta hai, isliye n squared kaam ke lagbhag n chakkar lagte hain.

### Optimal

Saari squared distances ek saath nikaalo aur `eps * eps` se compare karo. Rows ke sum se bheed wale stalls milte hain. Kinare wale ki row mein koi bheed wala hota hai. Phir start se phailao: har bheed wale stall se ek baar poocho, table ki ek row jawab de deti hai.

## Code likho

Input padho, `read_stalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: Kinare wale stall ko khabar aage dene dena. Ek kinare wala stall saanjha ho to do bheed mil kar ek ho jaayengi.

**Pehle gino, phir sirf bheed wale stalls ko pahunch aage le jaane do.**
