## Samasya

**Kai barabar requests me se ek ko booking karne do, chahe wo ek hi samay alag servers par pahunchein.**

```text
Input               Output
6                   1 wait
3 30                2 run 1
race 0 c1 1 2       3 wait
begin 10 c1 3       kept
finish 12 c1 1 B7   1 done B7
begin 13 c1 1       1 run 1
begin 13 c2 1
```

Race ke dono servers ko `c1` ki koi value nahi dikhti. Server 2 pehle swap karta hai aur run 1 paata hai. Server 1 ke swap ko doosri value milti hai aur wo fail hota hai, isliye wo phir dekhta hai aur rukta hai.

## Samasya samjho

- Store me dekha hua lautte hi purana ho jaata hai. Sirf `swap` dekhne aur badalne ko jodta hai.
- "In progress" apne aap me ek state hai. Uske bina doosri request ko kuch nahi dikhta aur wo bhi book kar deti.
- Key rakhte hue server band ho sakta hai, isliye rakhna apne aap khatam hona chahiye.

> **Note:** Jis run ki lease khatam hai wo zinda ho sakta hai, bas dheema.

## Hal tak pahuncho

### Example 1: ek dheema server jo jaag jaata hai

`lease` 5 lo. Run 1 0 par shuru hota hai aur atak jaata hai. 5 par server 2 run 2 shuru karta hai. 6 par run 1 jaagta hai aur `B1` rakhna chahta hai. Store kehta hai ki sabse naya run 2 hai, isliye run 1 ko `False` milta hai aur uska jawab phenk diya jaata hai.

**Kyun ye example?** Sirf samay run 1 ko nahi rok sakta, kyunki use pata nahi ki wo soya tha. Uska number store ko bata deta hai.

### Brute force

Saari calls ki common history padho. Parakhna aasaan hai, par jo servers sirf store baant-te hain unke paas aisi history nahi hoti.

### Optimal

Har key ke liye `[n, since, answer]` rakho. `begin` ise padhta hai, tay karta hai, aur theek padhi hui value se swap karta hai. Swap fail ho, to phir padhta hai aur naye sire se tay karta hai. `finish` yahi ek koshish me karta hai: swap fail hua, matlab naya run shuru ho chuka hai.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(k) for k keys hai.

Aam galti: Padhna, aur phir padhe hue par bharosa kar lena. Ek user ke saath ye har test paas karta hai, aur us din fail hota hai jab pita aur beti saath me button dabate hain.

**Jo padha us par tay karo, par likho tabhi jab wo ab bhi sach ho.**
