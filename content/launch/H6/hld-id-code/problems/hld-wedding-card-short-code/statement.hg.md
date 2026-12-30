**Ek class `CardCodes` likho jo shaadi ke nimantran ke number ko chhape card ke liye chhote code me badle, aur type kiye hue code ko wapas number me.**

Digits aur letters milkar 62 characters hote hain. Unme se paanch chhapne par ek doosre jaise dikhte hain, isliye chhod diye gaye hain: digits `0` aur `1`, bade letters `I` aur `O`, aur chhota letter `l`. Baaki 57 hamara **alphabet** hain, isi order me, jinki value 0 se 56 hai:

```text
23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz
```

Yaani `2` ki value 0 hai, `9` ki 7, `A` ki 8, `Z` ki 31, `a` ki 32 aur `z` ki 56.

Program ek `CardCodes(width)` banata hai.

- `encode(n)` `n` ko base 57 me in characters se likhta hai, sabse badi place value wala character pehle. Code `width` se chhota ho to uske **shuru me** `2` lagte hain, jab tak usme `width` characters na ho jaayein. Lamba code waisa hi rehta hai.
- `decode(text)` wo number lautata hai jiska code **theek** `text` hai, ya `None`. In par `None` lautao:
  - `width` se chhota text, khaali text bhi;
  - aisa text jisme alphabet ke bahar ka koi bhi character ho. Kuch sudhaara nahi jaata: `O` ko koi aur letter nahi maana jaata, aur `a` aur `A` alag hain;
  - `width` se lamba text jo `2` se shuru ho, kyunki `encode` aisa kabhi nahi likhta.

Sirf number bada hone ki wajah se koi code mana nahi hota.

**Java, C++ aur JavaScript me.**

- 20 characters ka code 2^63 se bahut bade number ka bhi ho sakta hai, isliye `decode` Java me `BigInteger` lautata hai, C++ me `optional<Big>`, jahan `Big` 128-bit ka `__int128` hai, aur JavaScript me `BigInt`.
- `None` ki jagah Java aur JavaScript me `null` lautao, C++ me `nullopt`.
- `encode` ko Java me `long`, C++ me `long long` aur JavaScript me `BigInt` milta hai; `width` aam number hai.
