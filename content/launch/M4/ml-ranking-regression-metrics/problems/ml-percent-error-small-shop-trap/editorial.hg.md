## Samasya

**Har dukaan ka mean percent miss, bina percent wale din, aur poori sale ke percent mein poora miss batao.**

```text
Input            Output
1                41.666667 1 28.571429
2 4              4.583333 0 3.000000
5 10 0 20
100 200 150 50
10 10 0 25
105 200 155 55
```

Dukaan 1 ne 5 beche aur guess 10 tha, yaani 100 percent ka miss, aur wahi ek din uska MAPE 41.67 tak le jaata hai. Wahi 5 packets dukaan 2 ke pehle din sirf 5 percent hain.

## Samasya samjho

- Rows dukaanein hain, isliye har sum columns ke saath chalta hai, `axis=1`.
- Asli sale 0 ho to din MAPE se bahar hai, par WAPE mein rehta hai.
- Mean sirf rakhe gaye dinon par liya jaata hai, saare dinon par nahi.

> **Note:** Chhode gaye din hamesha batao. 30 mein se 3 dinon se bana MAPE kam hi batata hai.

## Hal tak pahuncho

### Example 1: chai ki ek dukaan

Asli sales 2, 0, 50, 48 aur guesses 4, 6, 50, 42. Percent 100, koi nahi, 0 aur 12.5 hain, isliye MAPE 112.5 / 3 = 37.5 hai aur ek din chhoda gaya. Misses 2, 6, 0, 6 hain, kul 100 mein se 14 packets, isliye WAPE 14 hai.

**Kyun ye example?** Sabse chhota din MAPE tay kar deta hai, jabki uska miss sirf 2 packets tha.

### Brute force

Har dukaan aur har din par chalo, zero ke liye ek `if` ke saath. 40,000 values kam hain, par loop ek baar mein ek hi chhota step karta hai.

### Optimal

Ek table misses ki banao aur ek table jo sale wale din mark karti hai. Sirf mark ki hui jagah par divide karo, baaki jagah 0 rakho, taaki 0 se division kabhi na ho. Row sums se percents, rakhe gaye din aur dono totals milte hain. Jis dukaan ka koi din nahi bacha, use ant mein -1 do.

## Code likho

Input padho, `percent_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · d) hai aur extra space O(s · d) hai.

Aam galti: Zero wale dinon ko WAPE se bhi hata dena. Tab band dukaan ko bheje 50 packets koi miss hi nahi ginte.

**Percent utna hi bharosemand hai jitna line ke neeche ka number.**
