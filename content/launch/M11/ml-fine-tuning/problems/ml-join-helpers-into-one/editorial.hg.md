## Samasya

**Kai tuned models ko jodo: unke badlaav trim karo, har jagah ki disha par vote karao aur sirf sehmat walon ka average lo.**

```text
Input         Output
1             2
3 4 50 1.00   15.000000000 20.000000000 22.000000000 49.000000000
1 1 2
10 20 30 40
16 21 30 35
14 20 22 42
7 20 29 49
```

Jagah 1 par badlaav 6, 4 aur -3 hain, tickets 1, 1 aur 2 ke saath. Vote 4 hai, isliye -3 bahar rehta hai aur 6 aur 4 ka average 5 hai.

## Samasya samjho

- Trim badlaav ko dekhta hai, weights ko nahi, aur har helper ko akele.
- Rakhe jaane wale badlaavon ki ginti upar round hoti hai, isliye har helper kam se kam ek rakhta hai.
- 0 wala rakha hua badlaav kisi se sehmat nahi hota aur jagah ko disputed nahi banata.

> **Note:** Sirf sehmat walon par average lena zaroori hai. Saare helpers se divide karne par wo badlaav chhota ho jaata jo sirf ek helper ko chahiye tha.

## Hal tak pahuncho

### Example 1: ek jagah, teen helpers

Rakhe hue badlaav 8, -2 aur -3, tickets 1, 2 aur 1. Vote 8 - 4 - 3 = 1 hai, isliye upar wala paksh jeetta hai jabki do helpers neeche jaate hain. Sirf 8 ginta hai, aur juda badlaav 8 hai.

**Kyun ye example?** Helpers ki ginti neeche ko chunti, aur seedha weighted average 0.25 deta.

### Brute force

Har helper ka bacha hua sabse bada badlaav baar baar chuno, phir har jagah ko loops se tay karo. 20,000 jagah aur 20 percent rakhne par ye har helper ke liye karodon steps hain.

### Optimal

Poori tables par kaam karo. Base ghatao, phir har row ki absolute values ko minus karke stable sort se lagao: barabar size apni jagah ke order mein rehte hain. Har row ki pehli entries zeros ki table mein copy karo. Tickets se guna karo, columns jodo aur sign lo. Us sign wali entries true aur false ki table banati hain; wahi badlaavon ke sum aur tickets ke sum dono ko mask karti hai. Jahan koi jeeta hai wahan divide karo. Saare sums whole numbers hain, isliye vote ka 0 exact hai.

## Code likho

Input padho, `join_helpers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K · d log d) hai aur extra space O(K · d) hai.

Aam galti: Sabse bade pehle laane ke liye badhte sort ko ulta kar dena. Isse barabar size bhi ulte ho jaate hain, aur galat jagahein trim se bachti hain.

**Trim akele, vote saath mein, phir average sirf jeetne walon ka.**
