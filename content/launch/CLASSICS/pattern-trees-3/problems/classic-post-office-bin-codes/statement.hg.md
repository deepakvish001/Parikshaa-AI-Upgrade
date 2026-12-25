Sonpur ka post office chitthiyan aise bins se chhaantta hai jo ek binary tree ki tarah jude hain. Bin `1` sabse upar hai. Kisi bin ke neeche **left** bin, **right** bin, dono, ya koi nahi ho sakta. Jis bin ke neeche koi bin nahi, wo **end bin** hai. Har bin par ek digit likha hai.

End bin ka **code** wo number hai jo bin `1` se us bin tak neeche jaate hue digits ko ek ke baad ek likhne se banta hai. Code zero se shuru ho sakta hai, aur bahut lamba bhi ho sakta hai.

**Saare end bins ke codes ka sum batao, modulo `1000000007`** (ye ek prime number hai).

Function `codeTotal(n, digit, left, right)` likho (Python aur C me: `code_total`) jo ye sum lautaye. `left[i]` aur `right[i]` bin `i` ke neeche wale bins hain, ya `0` jab koi nahi.
