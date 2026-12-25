## Samasya

**Har us start ke liye jahan kam se kam `k` cards bache hain, sabse bada tag nikaalo aur sab jodo.**

```text
Input   Output
5 2     192
35142
```

Chaar starts ke best tags 54, 54, 42 aur 42 hain, to sum 192 hai.

## Samasya samjho

- Cards left se right padhe jaate hain, kram nahi badal sakte.
- Tag me theek `k` cards hote hain.
- Sum modulo 1000000007 me hai, par sabse bada tag asli value se chuna jaata hai.

> **Note:** Remainders se tags compare nahi kar sakte. Tareeka digits chune, numbers compare na kare.

## Hal tak pahuncho

### Example 1: ek card jo aage judta hai

Kisi suffix ka best do-card tag `42` hai. Aage card `5` aata hai. 5, 4 se chhota nahi, to aage lagao: `542`. Shuru ka non-increasing run `542` hai, to uska aakhri digit 2 nikalta hai aur tag `54` banta hai.

**Kyun ye example?** Isse dikhta hai ki har step par ek digit judta aur ek nikalta hai.

### Brute force

Har start par greedy chalao. `n = 200000` aur `k = 100000` par ye lagbhag 10 billion steps hai.

### Optimal

`i` se best tag ya to card `i` chhodta hai, yaani purana tag, ya card `i` ke baad purane suffix ke best `k−1` digits leta hai. Wo purana tag hai jisse ek digit hataya gaya: pehla digit jo apne agle se chhota ho, warna aakhri. Isliye card `i` tabhi judta hai jab wo purane pehle digit se chhota na ho. Hatne wala digit shuru ke non-increasing run ka aakhri hai. Us run ko queue me rakho. Tag ka baaki hissa hamesha `s` ka suffix hota hai, to uski value pehle se nikaalo. Jab tak digit fit ho, run me jodte raho.

## Code likho

Input padho, `sumBestTags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:biggest-evidence-tag-from-ever-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: card ko sirf strictly bada hone par jodna.

**Padosi suffix ke jawab aksar ek insert aur ek delete se alag hote hain.**
