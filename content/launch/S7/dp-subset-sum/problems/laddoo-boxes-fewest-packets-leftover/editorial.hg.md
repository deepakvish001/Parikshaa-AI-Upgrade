## Samasya

**Kam se kam ek, aur sabse kam packets kholo taaki `m` ke dabbon me bharne par theek `r` bachen.**

```text
Input         Output
5 7 3         2
12 8 20 9 5
```

7 ke dabbe hon to 12 aur 5 wale packets 17 laddoo dete hain, aur 3 bachte hain.

## Samasya samjho

- `r` 0 ho tab bhi kam se kam ek packet kholna hai.
- Sirf bacha hua matter karta hai, dabbon ki ginti nahi.
- Koi group kaam na kare to jawab `-1`.

> **Note:** Total 10^12 tak jaate hain, sab likhna mushkil hai. Bache hue sirf `m` tarah ke hain, zyada se zyada 1000.

## Hal tak pahuncho

### Example 1: paanch wale dabbe

Packets 4, 3 aur 9, m = 5 aur r = 2. Akele ye 4, 3 aur 4 bachate hain. Pairs 7, 13 aur 12 dete hain, jo 2, 3 aur 2 bachate hain. To do packets kaafi hain.

**Kyun ye example?** Isse dikhta hai ki pair aisa bacha hua de sakta hai jo koi akela packet nahi deta.

### Brute force

Packets ka har group dekho. 1000 packets par 2^1000 groups hain.

### Optimal

Kisi bhi group me `x` wala packet jodne se uska bacha hua `v` badal kar `(v + x) mod m` ho jata hai, group chahe jo ho. To har bache hue ke liye sirf sabse kam packets rakho. Har jagah khaali se shuru karo, kyunki group me packet chahiye. Har packet par row ki copy lo. Akela packet `x mod m` par 1 deta hai. Har purani jagah `v` naye bache hue par `best[v] + 1` deti hai. Chhoti value rakho. Aakhir me jagah `r` padho.

## Code likho

Input padho, `fewestPackets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:laddoo-boxes-fewest-packets-le-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: jagah 0 ko value 0 se shuru karna. Tab `r = 0` par galat 0 aata hai.

**Jab sirf remainder poochha ho, to remainder hi poori state ban sakta hai.**
