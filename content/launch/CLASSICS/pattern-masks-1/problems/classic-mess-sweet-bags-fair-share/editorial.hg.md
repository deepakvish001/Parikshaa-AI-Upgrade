## Samasya

**Bags ko k bachchon me aise baanto ki sabse bada hissa jitna ho sake chhota ho.**

```text
Input   Output
3 2     8
8 3 5
```

Bags me 8, 3 aur 5 hain. Ek bachcha 8 leta hai aur doosra 3 + 5 = 8. Dono ke paas 8 hain, aur isse kam nahi ho sakta, kyunki 16 mithaiyaan do me baatne par 8 chahiye.

## Samasya samjho

- `bags[i]` bag `i` ki mithaiyaan hain, aur bag kabhi khola nahi jata.
- `k` bachchon ki ginti hai; kisi bachche ko kuch na mile to bhi chalta hai.
- Sirf sabse bada hissa print karo, ye nahi ki kisko kya mila.

> **Note:** Zyada se zyada 12 bags hain, to bags ke sirf 4096 sets bante hain. Ye chhoti limit masks ka ishara hai.

## Hal tak pahuncho

### Example 1: greedy bantwara jo galat ho jata hai

Bags 3, 3, 2, 2, 2 aur do bachche lo. Sabse bada bag kam wale ko dene par 3, 3, phir 2, 2, phir 2 milta hai: hisse 7 aur 5 bante hain. Par 3 + 3 aur 2 + 2 + 2 se 6 aur 6 milte hain.

**Kyun ye example?** Isse dikhta hai ki natural greedy rule exact nahi hai, to har bantwara dekhna padta hai.

### Brute force

Har bag ke liye k bachchon me se har ek try karo. Ye k^n tareeke hain, 12 bags aur 12 bachchon par karib 9 · 10^12, bahut slow.

### Optimal

Bags ke har mask ka jod nikaalo. Ek bachche ke saath mask ka bada hissa uska jod hai. Ek bachcha jodne ke liye use mask ka koi bhi submask `s` lene do; pehle wale baaki baantte hain, to hissa `sum[s]` aur `mask ^ s` ke purane jawab ka max hai. Sabse chhota rakho. Submasks par `s = (s - 1) & mask` se chalo. Saare masks par har bachche ke liye 3^n steps lagte hain.

## Code likho

Input padho, `fairShare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-sweet-bags-fair-s-run]]

Time complexity O(k · 3^n) hai aur extra space O(2^n) hai.

Aam galti: greedy par bharosa karna jo sabse bada bag sabse kam wale ko deta hai, ya average ko upar round karke print karna.

**Chhote set ko groups me baantna ho to ek group ko submask lo aur baaki dp se hal karo.**
