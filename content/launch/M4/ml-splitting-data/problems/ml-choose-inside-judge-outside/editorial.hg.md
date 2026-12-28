## Samasya

**Har judge pile ke liye us pile ko dekhe bina brake chuno, aur honest score ki tulna easy score se karo.**

```text
Input    Output
1        1 4 4
3 3 2    12.000000 1 10.000000
1 4
0 1 1
-2 6 2
0 1 2
```

Judges ke miss 4, 31.36 aur 0.64 hain, isliye honest score 12 hai. Easy tareeka 10 ka daava karta hai.

## Samasya samjho

- Har judge pile ka apna brake ho sakta hai. Score tareeke ka hai, kisi ek brake ka nahi.
- Dono errors dinon se divide hote hain, isliye badi pile chhoti se zyada ginti hai.
- Choice rule lagbhag barabar errors mein sabse bada brake leta hai.

> **Note:** Easy score kai koshishon mein sabse kam wala hai, isliye aksar thoda kismat wala hota hai. Honest score ko aisi madad nahi milti, par chhoti list par wo kisi bhi taraf gir sakta hai.

## Hal tak pahuncho

### Example 1: chhoti list ka judge 0

Teen din, har pile mein ek: x 1, 2, 1 hai, y 2, 6, 1 hai, brakes 0 aur 5. Judge 0 ke liye din 2 se seekho aur din 1 par test karo: slopes 1 aur 1/6, miss 16 aur 32.11. Din 1 se seekho aur din 2 par test karo: slopes 3 aur 1.33, miss 4 aur 0.11. Jod 20 aur 32.22 hain, isliye brake 0 chuna gaya. Din 1 aur 2 se slope 13 / 5 = 2.6 hai, aur din 0 par galti 0.6 hai, yaani miss 0.36.

**Kyun ye example?** Ek judge teeno steps dikha deta hai.

### Brute force

Har slope dinon se dobara seekho. 50 piles, 100 brakes aur 40,000 dinon par ye lagbhag 10 billion steps hain.

### Optimal

Har pile ke x·x, x·y aur y·y ke sums rakho. Piles o aur v ke bina slope ko poore sums minus do entries chahiye. Pile v ke miss Σy² − 2w·Σxy + w²·Σx² hain, ye bhi sirf sums. Isliye (o, v, brake) shape ka ek array banao, v = o wali jagah 0 karo, v par jodo aur divide karo. Ek hi pile chhodkar yahi formula judge ke miss aur easy errors deta hai.

## Code likho

Input padho, `honest_choice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m * k^2) hai aur extra space O(m * k^2) hai.

Aam galti: Inner test mein sirf v ko chhodna. Tab judge chunne mein pehle hi madad kar chuka hai.

**Jo parkhega, usne chunne mein madad nahi ki honi chahiye.**
