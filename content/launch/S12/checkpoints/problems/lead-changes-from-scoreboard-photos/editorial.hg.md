## Samasya

**Saari photos dikhane wali counting me sabse zyada lead changes batao, ya -1.**

```text
Input   Output
2       3
4 3
1 1
```

Board 1 - 1 se guzarta hai aur 4 - 3 par khatam hota hai. Dono ki ek-ek ballot se 1 - 1 banta hai, ek pehla leader aur koi change nahi. Agar B pehle aage tha, to agli 5 ballots (A ko 3, B ko 2) A, B, B, A, A ho sakti hain: pehli ballot par lead badalti hai aur phir har do par, kul 3 baar.

## Samasya samjho

- Photos mili-juli hain, par votes sirf badhte hain, to kul votes unka order batate hain.
- Barabar total wali do photos bilkul same honi chahiye.
- Tie se ye yaad nahi mitta ki aakhri leader kaun tha.

> **Note:** Votes 10^9 tak jaate hain, to koi solution ek-ek ballot nahi chal sakta.

## Hal tak pahuncho

### Example 1: ek gap me do swings

0 - 0 se shuru karo aur ek photo 2 - 3 lo. Maano A pehle 1 - 0 se aage. Bachi A ki 1 ballot aur B ki 3. B ko 1 - 2 par aage jaane ko 2 ballots chahiye: ek change. Phir A ko 2 chahiye par uske paas 1 hai. To 1 change. Agar B pehle aage ho, to 0 - 1 se A 2 ballots se 2 - 1 par aage, phir B 2 ballots se 2 - 3 par aage: 2 changes.

**Kyun ye example?** Isse dikhta hai ki pehla leader chunna jawab badal deta hai.

### Brute force

Photos jo boards allow karti hain un par ek-ek ballot chalo aur best ginti rakho. Lagbhag A guna B boards chahiye, 10^9 ke paas namumkin.

### Optimal

Total se sort karo aur check karo ki koi score kabhi na ghate. Gap me margin aur aakhri leader pata hain. Pehle change ke liye doosri side ko utni ballots chahiye jitni ek aage jaane me lagti hain; har agle ko 2, baari baari se. Isse formula banta hai. Zyada changes hamesha kam se kam utne hi acche hain, to har aakhri leader ka sirf best rakho.

## Code likho

Input padho, `maxLeadChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lead-changes-from-scoreboard-p-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: hamesha A ko pehla leader maanna, ya tie wali photo par pichla leader bhool jaana.

**Gap ke andar order free ho, to sirf budget matter karta hai: har swing ka daam tay hai.**
