## Samasya

**Ties junior ko milne par har match kaun jeetta hai, aur sabse pehla sabse bada score kis match mein hai?**

```text
Input   Output
1       1 2
3 2     2
40 12
25 60
10 33
```

Match 1 mein scores 40, 25 aur 10 hain, to batter 1 jeetta hai; match 2 mein batter 2 ka 60 jeetta hai, jo sabse bada score bhi hai.

## Samasya samjho

- Ek column ek match hai, isliye winners `axis=0` par milte hain.
- Batter aur match ke numbers 1 se shuru hote hain, 0 se nahi.

> **Note:** dono tie rules ulti dishaon mein hain.

## Hal tak pahuncho

### Example 1: top par tie

Ek match ke scores `6, 9, 9` hain. Ulta karne par `9, 9, 6`, aur `argmax` position 0 batata hai. 3 batters hain, to 3 − 0 yaani batter 3, jo 9 banane walon mein sabse junior hai.

**Kyun ye example?** seedha `argmax` batter 2 bolta.

### Brute force

Har match mein batters ko upar se neeche dekho, aur jab score current top ke barabar ya bada ho to winner badlo. "Barabar ya bada" se baad wale batter tie jeet jaate hain. Ye sahi hai par Python mein har cell par loop hai.

### Optimal

`argmax(axis=0)` har column ke liye ek row position deta hai, barabar mein hamesha pehli. Rows ulti karne par "aakhri" ban jaata hai "pehla", aur `n - position` seedha 1 se gine gaye batter number mein badal deta hai. Best match ke liye har column ka maximum lo aur us list par `argmax` lagao, jo pehle hi sabse pehle match ko chunta hai.

## Code likho

Input padho, `awards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m) hai aur extra space O(m) hai.

Aam galti: dono tie rules ek saath ulta dena, ya best match ko team total se tay karna.

**`argmax` ka matlab hamesha pehla maximum; data aise lagao ki pehla wahi ho jo tumhe chahiye.**
