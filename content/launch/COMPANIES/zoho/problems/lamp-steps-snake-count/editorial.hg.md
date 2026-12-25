## Samasya

**`n` rows ka pyramid print karo jisme card numbers snake kram me chalte hain aur `m` ke baad dohraate hain.**

```text
Input   Output
4 7     ...1...
        ..3.2..
        .4.5.6.
        3.2.1.7
```

Ginti 1, phir 2 aur 3, phir 4 se 6, phir 7, 1, 2, 3 hai. Row 2 aur row 4 right se likhi jaati hain, to wo `3.2` aur `3.2.1.7` padhi jaati hain.

## Samasya samjho

- Row `i` me theek `i` cards hain.
- Ginti rows ke paar chalti hai aur `m` ke baad hi 1 par lautti hai.
- Har line `2n - 1` characters ki hai, dono taraf dots ke saath.

> **Note:** Yahan do alag baatein hain: numbers kis kram me bante hain, aur kis kram me likhe jaate hain. Unhe ek ek karke sambhalo.

## Hal tak pahuncho

### Example 1: chhota pyramid aur chhota cycle

`m = 4` ke saath 3 rows lo. Row 1 ko 1 milta hai, to `..1..`. Row 2 ko 2 aur 3 milte hain aur ulte hote hain, to `.3.2.`. Row 3 ko 4, phir dobara shuru hokar 1 aur 2 milte hain, to `4.1.2`.

**Kyun ye example?** Isme ek ulti row bhi hai aur row ke andar ginti ka dobara shuru hona bhi.

### Brute force

Dots ka grid banao aur row ki disha me do column chhodte hue cell by cell chalo. Iska kharcha grid ka size hai, jo zyada se zyada karib 180 hazaar cells hai.

### Optimal

Poore pyramid ke liye ek counter `used` rakho. 0 se ginte hue card number `used` par `used % m + 1` dikhta hai. Har row ke cards ginti ke kram me jama karo. Agar row ka number even hai to list ulti karo. Cards ko ek ek dot se jodo aur dono taraf `n - i` dots lagao. Isse tez kuch nahi ho sakta, kyunki picture me hi itne characters hain.

## Code likho

Input padho, `lampStairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-steps-snake-count-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: card me `used % m` likhna. Tab jahan `m` hona chahiye wahan 0 chhapta hai.

**Values ek kram me banao, rakho doosre kram me.**
