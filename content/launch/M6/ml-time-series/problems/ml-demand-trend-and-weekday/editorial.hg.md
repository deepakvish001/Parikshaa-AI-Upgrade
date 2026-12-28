## Samasya

**Har din ke kharch ko dheeme level, dohrati lay aur bache hue mein baanto.**

```text
Input               Output
1                   16.500000 19.000000 20.500000 22.000000
6 2                 -3.500000 3.500000
10 20 16 24 18 28   0.000000 0.500000 0.000000 -0.500000
```

Din 1 din 0 se 2 ko dekhta hai, kinaare aadhe gine jaate hain, isse 16.5 milta hai. Kharch 20 tha, isliye lay aur bache hue ke liye 3.5 bachta hai.

## Samasya samjho

- Ek poore period ki window mein har jagah ek baar aati hai, isliye lay uske andar kat jaati hai.
- Even period mein beech mein rehne ke liye dono kinaare ke din aadhe chahiye.
- Lay ki values ka sum 0 hai, isliye poori oonchai level ke paas rehti hai.

> **Note:** Pehle aur aakhri `period // 2` dinon ka level nahi hota. Unke liye banao mat.

## Hal tak pahuncho

### Example 1: do din ki lay wali dukaan

Kharch 6, 10, 8, 14, 10, period 2. Levels (3 + 10 + 4) / 2 = 8.5, (5 + 8 + 7) / 2 = 10 aur (4 + 14 + 5) / 2 = 11.5 hain. Farq 1.5, -2 aur 2.5 hain. Jagah 0 ko -2, jagah 1 ko 2 milta hai; bacha hua -0.5, 0 aur 0.5 hai.

**Kyun ye example?** Kharch jhoolte hue badhta hai, aur badhat sirf level dikhata hai.

### Brute force

Har din ke liye poori window jodo. 30,000 din aur 5,000 ke period par ye lagbhag 125 million jod hain, seedhe loop ke liye bahut dheema.

### Optimal

Running sums ho to ek ghataav kisi bhi `period` dinon ka mean deta hai. Odd period mein yahi level hai. Even mein do padosi windows ka mean theek wahi aadhe kinaare deta hai. Phir har jagah ke farq ka sum aur count nikalo, divide karo, aur unke mean se khiskao.

## Code likho

Input padho, `split_layers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Jagah ko pehle andar ke din se ginna. Wo din `period // 2` hai, isliye lay ki har value galat jagah ke neeche pahunch jaati hai.

**Lay ko hatana ho to poore period par mean lo, lay ko dhoondhna ho to ek jagah par mean lo.**
