## Samasya

**Din raat ke ek plan ko sabse kam payment mein doosra plan banao, ek baar khul kar aur ek baar midnight paar kiye bina.**

```text
Input        Output
2            90 21375
2 1440 2 5   60 120
1430 5
3 0
0 3
3 100 1 1
10 50 90
2 0 0
0 1 1
```

Midnight ke paar teeno log sirf 15 minute der se shuru karte hain, kharch 90. Bina midnight wala raasta 1425 minute lamba hai, aur wahi disha mehngi bhi hai.

## Samasya samjho

- Log ek jaise hain, isliye sirf har gap se guzarne walon ki ginti maayne rakhti hai.
- Der aur jaldi ke daam alag hain.
- Aakhri time se midnight hokar pehle time tak ke gap mein bhi minute hain.

> **Note:** Paar na kar sako to koi chunaav hi nahi hai: old minus new ka running sum hi batata hai ki har gap se kitne log guzarenge.

## Hal tak pahuncho

### Example 1: teen times ka ghera

Day 12, times 0, 4, 10, old 0 0 3, new 3 0 0, dono daam 1. Running farq -3, -3, 0 hain aur gap 4, 6, 2. Bina paar kiye cost 3 · 4 + 3 · 6 = 30. 3 logon ko der ki taraf midnight paar karne do: gintiyan 0, 0, 3 ho jaati hain aur cost 3 · 2 = 6.

**Kyun ye example?** Teeno gap ek hi 3 se badalte hain, aur do lambe gaps ki jagah chhota gap paisa deta hai.

### Brute force

Har purana start har naye start ko har mumkin tareeke se do. 15 logon par hi ek trillion se zyada tareeke hain. Har mumkin crossing ginti ko saare gaps par aazmana 50,000 · 50,000 steps hai.

### Optimal

Maan lo c log midnight paar karte hain. Har gap ki ginti uska running farq plus c hai, aur uski cost do alag baahon wala V hai, gap ke minutes se guna. Aise V ka sum kisi ek kone par sabse kam hota hai. c ko ek badhao to cost un minutes ke liye `later` badalti hai jinki ginti zero se upar hai aur baaki ke liye `earlier`. Balance wahan hai jahan saare minutes ka `later / (later + earlier)` hissa us par ya neeche ho. Farq sort karo, minutes jodo aur wahin ruko.

## Code likho

Input padho, `least_shift_cost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Seedha median le lena. Wo tabhi sahi hai jab dono daam barabar ho aur saare gap ek lambai ke ho.

**Ghere par ek number azaad hota hai, aur sorting uski sabse achhi value bata deti hai.**
