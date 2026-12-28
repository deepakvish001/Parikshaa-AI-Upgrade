## Samasya

**List ko usi se kai baar dobara nikal kar pata karo ki median kitna khisak sakta tha.**

```text
Input            Output
1                20.000000 12.583057 17.500000 25.000000
3 4 5 50
10.0 40.0 20.0
```

Chaar medians 20, 40, 20 aur 10 hain. Unka mean 22.5 hai aur squared gaps ka jod 475, isliye spread 475 / 3 ka root hai.

## Samasya samjho

- Redraw ki length list jitni hi hai, aur jagahein repeat ho sakti hain.
- `level` wo hissa hai jo beech mein rehta hai; bacha hua dono taraf se barabar katta hai.
- Jawab `seed` se tay hota hai, isliye call theek wahi honi chahiye jo di gayi hai.

> **Note:** Ise bootstrap kehte hain. Mean ke standard error ka formula hota hai; median ka koi aasan formula nahi, aur redraw dono ke liye chalta hai.

## Hal tak pahuncho

### Example 1: teen buses

Delays 4, 6 aur 30. Jagahon ki rows 0 0 2, 1 2 2 aur 1 0 1 se 4 4 30, 6 30 30 aur 6 4 6 milte hain. Unke medians 4, 30 aur 6 hain: mean 13.33, aur divisor 2 ke saath standard deviation 14.47.

**Kyun ye example?** Ek door ki value median ko uchhaal deti hai, aur redraws ye dikhate hain.

### Brute force

Redraws ko ek ek karke lo, sort karo, beech padho. Das trains ke 200,000 redraws par ye 200,000 alag calls hain, aur har ek lagbhag kuch nahi karti.

### Optimal

`late[places]` jagahon ki poori table ko ek step mein delays ki table bana deta hai. `np.median` `axis=1` ke saath har redraw ka ek number deta hai. Standard deviation mein `ddof=1` chahiye, aur `np.percentile` `(100 - level) / 2` aur `(100 + level) / 2` par statement ka seedhi line wala rule khud maanta hai.

## Code likho

Input padho, `redraw_median` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b · n) hai aur extra space O(b · n) hai.

Aam galti: Medians `axis=0` par lena. Code chal jaata hai, par wo alag redraws ko mila deta hai aur `n` numbers deta hai.

**Naya data na mile to apne data ko hi duniya maano aur dobara nikalo.**
