## Samasya

**Page khatam hone par kati hui table ko jodo, aur uske apne jod se chhooti hui rows pakdo.**

```text
Input
1
{"pages": [[["Carton", "Goods", "Pieces"], ["13", "Hose 2 m", "8"], ["14", "Taps, chrome", "40"], ["", "and brass, half inch", ""]], [["Carton", "Goods", "Pieces"], ["", "Washers", "200"], ["", "TOTAL", "240"]]]}

Output
{"doubt": [2], "rows": [{"carton": "13", "goods": "Hose 2 m", "pieces": 8}, {"carton": "14", "goods": "Taps, chrome and brass, half inch", "pieces": 40}, {"carton": "14", "goods": "Washers", "pieces": 200}]}
```

Page 2 ke washers apna carton page 1 se lete hain, aur jod bhi wahin se aage chalta hai. Chhapa hua total nahi milta, isliye page 2 insaan ke paas jaata hai.

## Samasya samjho

- Heading aur chhape hue jod maal nahi hain, par jod kaam ke hain: wo muft ki jaanch hain.
- Khaali pieces cell matlab "ab bhi upar wali row", sirf carton cell khaali matlab "ab bhi wahi carton".
- Jod saare pages par chalta hai.

> **Note:** Program shaq wale page ko theek nahi karta. Wo batata hai kahan dekhna hai, aur broker ke clerk ko yahi chahiye.

## Hal tak pahuncho

### Example 1: beech mein kati hui row

Page 1 carton 7, `Hooks`, 80 pieces aur jod 80 par khatam hota hai. Page 2 bina pieces ke `galvanised` se shuru hota hai, phir ditto, `Eyes`, 20, aur total 100. List hai `Hooks galvanised` 80 aur `Eyes` 20, dono carton 7 mein. Dono jod sahi hain.

**Kyun ye example?** Page ke paar jaane wali har cheez isme paanch rows mein aa jaati hai.

### Brute force

Har row ko uska kind do, phir aage baaki text dhoondho, peeche carton, aur har jod ke liye phir se jodo. Chalta hai, par har row bahut si doosri rows dekhti hai.

### Optimal

Saare pages ke liye ek list aur ek jod rakho. Har row ya chhod di jaati hai, ya jod jaanchti hai, ya list ka aakhri element badalti hai, ya naya jodti hai. List pages ke loop se pehle bani hai, isliye page ka khatam hona koi khaas baat nahi.

## Code likho

Input padho, `join_pages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case, r rows on all pages hai aur extra space O(r) hai.

Aam galti: Har page ko uski apni nayi list ke saath padhna. Tab page ki pehli rows ke paas pakadne ko kuch nahi hota.

**Page ka ant kaagaz ka hai, table ka nahi.**
