## Samasya

**Zero se tay ginti ke steps neeche utro aur har step se pehle ka loss aur aakhri jagah batao.**

```text
Input            Output
1                40.000000000 5.000000000 1.250000000
2 1 3 0.250000   3.000000000 2.750000000
0 4
2 8
```

Base 0 aur weight 0 se pehla step 3 aur 4 par le jaata hai. Tab andaze 3 aur 11 hain, asli 4 aur 8, isliye loss (1 + 9) / 2 = 5 hai.

## Samasya samjho

- Losses `steps` hain; aakhri jagah ka loss unmein nahi hai.
- Galti andaza minus bhaav hai. Ulta sign loge to upar chadhoge.
- Base price aur har weight ke liye rate wahi hai.

> **Note:** Raasta sabse achhe jawab ke paas pahunchta hai par aksar bilkul wahan nahi. Kitna tez, ye rate tay karta hai, aur bahut bada rate ghaati ke paar kood jaata hai.

## Hal tak pahuncho

### Example 1: ek cycle

Ek ishaara 1, bhaav 10, rate 0.25. Galti -10 aur loss 100 hai. Dono dhalaan -20 hain, isliye base aur weight 5 ho jaate hain. Andaza 10 hai, galti 0, aur raasta wahin ruk jaata hai.

**Kyun ye example?** Step ki lambai bilkul theek baithti hai, isliye ant check karna aasaan hai.

### Brute force

Steps, cycles aur ishaaron par loop chala kar dhalaan jodo. 1000 steps, 10000 cycles aur 8 ishaaron par ye Python mein 80 million chhote kaam hain, bahut dheema.

### Optimal

Galtiyan ek array mein rakho. Loss unke square ka average hai, base ki dhalaan unke average ki dugni hai, aur ghumayi hui table ke saath ek product saare weights ki dhalaan deta hai. Phir sab hilao.

## Code likho

Input padho, `walk_downhill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · d) hai aur extra space O(n) hai.

Aam galti: Pehle base badalna aur weights ke liye dobara naapna. Wo alag raasta hai, alag numbers ke saath.

**Sab kuch ek jagah naapo, phir sab ek saath hilao.**
