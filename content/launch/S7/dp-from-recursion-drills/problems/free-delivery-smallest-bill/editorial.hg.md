## Samasya

**Daamon ke kisi chunav se banne wala t se kam na hone wala sabse chhota total nikaalo.**

```text
Input     Output
4 8       8
6 5 4 3
```

5 aur 3 ke daam milkar 8 banate hain, jo theek free delivery ki line hai.

## Samasya samjho

- Har cheez ek baar li jaati hai ya bilkul nahi.
- Bill theek t bhi ho sakta hai.
- Saare daamon ka jod t se kam ho to jawab -1.

> **Note:** State: dekhi hui cheezein aur bana total. Transition: cheez chhodo ya uska daam jodo. Base case: bina cheez ke total 0.

## Hal tak pahuncho

### Example 1: teen daam

Daam 2, 7 aur 8 lo aur t = 11. Shuru me sirf 0 banta hai. 2 ke baad 0 aur 2. 7 ke baad 0, 2, 7 aur 9. 8 ke baad 8, 10, 15 aur 17 bhi. 11 se upar pehla total 15 hai.

**Kyun ye example?** Isse dikhta hai ki jab koi chunav t ke paas na pade to sabse achha bill t se kaafi upar ho sakta hai.

### Brute force

Har cheez lo ya chhodo aur sabse achha bill rakho. 100 cheezon par ye 2 ki power 100 chunav hain.

### Optimal

Kai chunav ek hi total banate hain, aur maayne sirf total rakhta hai. Isliye 0 se saare daamon ke jod tak har total ka ek mark rakho, zyada se zyada 50000. Har daam ke liye sabse bade total se neeche aao aur s ko mark karo agar s − daam mark tha. Neeche aane se jo mark padhte hain wo is cheez se pehle ka hota hai. Aakhir me t se upar scan karo.

## Code likho

Input padho, `smallestBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:free-delivery-smallest-bill-run]]

Time complexity O(n · S), S is the sum of prices hai aur extra space O(S) hai.

Aam galti: totals ko upar ki taraf chalna, jisse ek cheez baar baar li ja sakti hai.

**Pehle poocho kaunse total ban sakte hain, phir unme se chuno.**
