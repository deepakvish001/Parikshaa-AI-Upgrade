## Samasya

**Net ko badle bina, sirf rescaling se, har unit ke squares ka sum kitna chhota ho sakta hai ye nikalo.**

```text
Input   Output
2       2.400000000e+01
2 2 1   2.400000000e+01 0.000000000e+00
1 1     1.200000000e+01
1 2     1.200000000e+01
0 0
2 0
4 7
1 1 2
2
2
2
0
2
```

Unit 0 ke andar 9 aur baahar 16 hai: sabse achhe scale par dono sides 12 ho jaati hain, isliye hissa 24 hai. Unit 1 kuch sunta hi nahi, isliye use lagbhag kuch bhi rakhna nahi padta.

## Samasya samjho

- A unit mein aane wale squares ka sum hai, bias ke saath; B jaane wale squares ka sum hai.
- Har unit apne aap mein azaad hai, isliye har hissa alag alag chhota kiya jaata hai.
- A ya B 0 ho to doosri side ko 0 ki taraf scale kar sakte hain, isliye jawab 0 hai.

> **Note:** Weight decay ise mehsoos karta hai: training inhi scales par fisalkar usi function ke sabse halke roop ki taraf jaati hai, isliye p = 1 par wo asal mein dono lengths ke product ko saza deta hai.

## Hal tak pahuncho

### Example 1: ek squared unit

Lo p = 2, A = 4, B = 4. Hissa 4r + 4 / r^2 hai, jahan r = s^2. Slope 4 - 8 / r^3 zero hota hai r = 1.26 par, aur hissa 5.04 + 2.52 = 7.56 hai, shuru ke 8 se kam.

**Kyun ye example?** Dono sides shuru mein barabar thi, phir bhi wo sabse neecha point nahi tha: aane wali side doosri se dugni honi chahiye.

### Brute force

Har unit ka scale numerically dhoondo. Chalta hai, par har unit par sainkdon steps lagte hain aur aisi range chahiye jisme jawab ho.

### Optimal

Unit s^p guna badhta hai, isliye uska hissa rA + B / r^p hai, r = s^2. Slope tab zero hai jab rA = pB / r^p, yaani r^(p+1) = pB / A. Tab aane wali side jaane wali ki p guna hai aur hissa (1 + 1/p) rA hai, jisse (1 + 1/p) (pB)^(1/(p+1)) A^(p/(p+1)) milta hai. Us point se pehle function girta hai aur baad mein badhta hai, isliye yahi minimum hai. Dono powers alag lene se 1e60 ka square aur cube bhi float ki range mein rehta hai.

## Code likho

Input padho, `lightest_units` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h (d + k)) hai aur extra space O(h) hai.

Aam galti: Plain ReLU ka "dono sides barabar karo" yaad rakh kar use har power par laga dena.

**Pehle dhoondo ki function kya mehsoos nahi karta, phir theek usi azaadi par minimise karo.**
