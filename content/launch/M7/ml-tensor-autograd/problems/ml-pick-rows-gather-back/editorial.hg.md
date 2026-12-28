## Samasya

**Rows, ya kisi axis par jagah, uthao aur har slope ko us jagah wapas bhejo jahan se uska number aaya tha.**

```text
Input                Output
1                    5.000000 6.000000 1.000000 2.000000 5.000000 6.000000 5.000000 6.000000
2 3 2 1              2.000000 0.000000 0.000000 0.000000 111.000000 3.000000
1 2 3 4 5 6
rows none 4 ;
2 0 2 -1
1 1 2 0 10 1 100 1
```

Row 2 pick mein teen baar aati hai, isliye uske pehle column mein 1 + 10 + 100 = 111 jama hota hai.

## Samasya samjho

- `pick` ke result ka shape `rows` ka shape hai, uske baad sheet ka baaki shape.
- Filler row aage copy hoti hai par us pick se wapas kuch nahi paati.
- `-1` aur aakhri jagah ek hi jagah hain.

> **Note:** Jo rows kisi ne nahi uthayi unka slope 0 rehta hai. Badi table mein lagbhag saari rows aisi hoti hain, isliye training ke kuch niyam aisi tables ko alag tarah se chalate hain.

## Hal tak pahuncho

### Example 1: do baar bola gaya word

Sheet 10, 20, 30 hai. Jagah 1, 1, 0 uthao, seed 4, 5, 6. Result 20, 20, 10 hai. Wapsi mein jagah 1 ko pehle 4 aur phir 5 milta hai, kul 9; jagah 0 ko 6; jagah 2 ko 0. Mita kar likhne par jagah 1 mein 5 dikhta.

**Kyun ye example?** Dohraayi jagah pehle aati hai, isliye akeli aakhri copy alag sum deti hai.

### Brute force

Result ki har jagah ko sheet ki flat jagah mein badlo aur ek ek number jodo. Ye sahi hai, par batch ke har number par Python ka loop wahi cheez hai jisse array code bachta hai.

### Optimal

Aage jaana array se indexing hai. Wapsi unhi jagahon par bina buffer wala add chalati hai, jo dohraayi jagahon par ek ke baad ek jaata hai. Filler ke liye negative rows ko seedha karo, tulna karo, aur jodne se pehle un copies ko chhod do. `pick_along` ke liye har axis ka ek jagah wala array pick ko aam indexing bana deta hai, aur wahi tuple dono taraf kaam aata hai.

## Code likho

Input padho, `pick` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(numbers picked) hai aur extra space O(numbers picked) hai.

Aam galti: Jodne ke baad filler row ko saaf karna. Kisi doosre pick ne jo slopes wahan rakhe the wo bhi mit jaate.

**Jaate waqt jo kai baar copy hua, wapsi mein uska sum hota hai.**
