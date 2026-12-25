## Samasya

**Un stations ke yatri jodo jinka sabse door wala end theek `k` stop par hai.**

```text
Input           Output
7               11
5 3 8 4 6 1 2
1
```

Chaaron end stations ka run 0 hai. 3 aur 8 yatri wale stations ka run 1 hai, aur junction ka 2. k = 1 par total 3 + 8 = 11.

## Samasya samjho

- Tree ka har number ek station ke yatri hain, aur `-1` yaani wahan patri nahi.
- Aakhri number `k` hai.
- Run sirf aage dekhta hai, sabse door wale end tak.

> **Note:** Junction se stops ginna alag sawaal hai.

## Hal tak pahuncho

### Example 1: ek chhoti side wali line

`6 1 2 -1 -1 3` lo, k = 1. 1 yatri wala station end hai, run 0. 2 ke neeche ek station 3 hai, to 3 ka run 0 aur 2 ka run 1. Junction 3 tak do stops me pahunchta hai, to run 2. Total 2.

**Kyun ye example?** Junction ke bagal me hi end station hai, phir bhi run 2 hai, kyunki sabse door wala end gina jaata hai.

### Brute force

Run ka array aakhri station se shuru karke peechhe bharo, phir jahan run k hai wahan ke yatri jodo. Ye O(n) hai aur tree arrays me chahiye.

### Optimal

Station ka run hai 1 plus aage wale dono stations ka bada run, aur na hone wali side -1 maani jaati hai taaki end station ko 0 mile. To pehle dono sides solve karni hain, yaani postorder. Run lautate waqt, k ke barabar ho to yatri jod lo.

## Code likho

Input padho, `shortTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stations-k-stops-before-line-e-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: junction se doori le lena, ya sabse door ki jagah sabse paas wala end lena.

**Height neeche se milti hai, depth upar se.**
