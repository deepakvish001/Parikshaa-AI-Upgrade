## Samasya

**Fibre aur radio orders chalao, aur naye pieces aur networks ki ginti batao.**

```text
Input   Output
5 4     2 3
1 2 4   0 2
2 1 5   2 1
1 1 5   0 1
1 3 5
```

Pehla order 2-3 aur 3-4 bichata hai. Radio link 1 aur 5 jodta hai. Teesre order ko 2-3 aur 3-4 bane milte hain aur wo baaki do bichata hai, jisse sab mil jaata hai. Chautha kuch nahi bichata.

## Samasya samjho

- Gap towers i aur i + 1 ke beech ki jagah hai.
- Fibre gaps ki baat hai, networks towers ki.
- Radio links bina koi gap bhare towers jod sakte hain.

> **Note:** Ek hi network ke do towers ke beech gap khaali ho sakta hai.

## Hal tak pahuncho

### Example 1: radio gap nahi bharta

4 towers lo. Radio 2-4 ke baad 3 networks. Fibre 1 se 4 tak 3 pieces bichata hai. Pieces 1-2 aur 2-3 networks milate hain, to sirf 1 network bachta hai, aur piece 3-4 ginti nahi badalta, par phir bhi bichta hai.

**Kyun ye example?** Teesra piece kuch naya nahi jodta, phir bhi bichaye gaye piece me ginta hai.

### Brute force

Har order ke liye l se r tak har gap dekho. Poori lambai wala order 40000 baar aaye to billions of steps lagte hain.

### Optimal

Do disjoint set union lo. Pehla towers ka, jo networks ginta hai. Doosra gaps ka, jisme i ka root, i ya uske baad ka pehla bina fibre wala gap hai. Fibre order me l ke root se shuru karo, aur jab tak wo r se chhota ho: fibre bichao, uske do towers jodo, use agle gap par point karo aur phir koodo. Har gap kul ek hi baar bichta hai.

## Code likho

Input padho, `towerOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:riverside-towers-fibre-and-rad-run]]

Time complexity O((n + q) · α(n)) hai aur extra space O(n) hai.

Aam galti: networks wale structure se tay karna ki kaun se gaps chhodne hain.

**Jis position ka kaam ho gaya, uske upar se pointer ko koodne do.**
