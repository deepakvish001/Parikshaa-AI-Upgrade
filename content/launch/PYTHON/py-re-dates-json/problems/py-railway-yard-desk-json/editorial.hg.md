## Samasya

**Square, stack, floor aur team ke sawaalon ka exact jawab sorted JSON mein kaise dete ho?**

```text
Input                                                    Output
3                                                        {"left":4,"op":"yard","side":4}
{"op":"yard","tiles":20}                                 {"op":"floor","side":6,"tiles":6}
{"op":"floor","length":12,"width":18}                    {"chance":"1/6","op":"team"}
{"op":"team","guards":2,"porters":2,"size":2,"need":2}
```

4 by 4 square mein 4 tiles bachte hain, side 6 ke tiles floor dhakte hain, aur chhe mein se ek team mein do guards hain.

## Samasya samjho

- Har number poora number hi rehna chahiye.
- "Kam se kam" matlab `need` se `size` tak ke cases jodna.

> **Note:** Jab `k` `n` se bada ho to `comb(n, k)` 0 hota hai, jisse pata chalta hai ki koi team nahi.

## Hal tak pahuncho

### Example 1: kam se kam ek guard wali team

1 guard, 3 porters, 2 ki team aur need 1 lo. Kul 6 teams. Ek guard wali: 1 guna 3, yaani 3. Do guards wali: koi nahi. To chance 3/6 hai, likha jaata hai 1/2.

**Kyun ye example?** ek chhoti ginti mein cases ka jod aur reduce dono dikhte hain.

### Brute force

Side aur rows ke liye binary search, Euclid khud, aur 200 tak Pascal triangle. Exact hai, bas lamba.

### Optimal

`isqrt(tiles)` side hai. Rows ke liye `r(r+1)/2 <= bags` se `r = (isqrt(8 * bags + 1) - 1) // 2`. `gcd` tile ki side hai. Team ke liye `comb` ke products jodo, `Fraction` se divide karo, aur team na ho to `None`, jise `json.dumps` `null` likhta hai.

## Code likho

Input padho, `answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * size) hai aur extra space O(1) hai.

Aam galti: 30 digit wale number ka `** 0.5` lena, jo aakhri digits kho deta hai.

**Bade poore numbers ko poore number wale functions chahiye.**
