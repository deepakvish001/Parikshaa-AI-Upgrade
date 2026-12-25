## Samasya

**Har bantware me favourites ke laddoo ka product jodo.**

```text
Input   Output
4       1
2 2 2   3
2 2 1   5
3 3 2   0
1 2 2
```

2 laddoo, 2 cousins aur 1 favourite me tareeke (0,2), (1,1) aur (2,0) hain. Favourite ki gintiyon ka jod 0 + 1 + 2 = 3.

## Samasya samjho

- `n` laddoo, `k` cousins, jinme `m` favourite.
- Ek favourite ko kuch na mile to poora product 0 hai.
- `m = 0` ho to jawab sirf tareekon ki ginti hai.

> **Note:** Laddoo ek jaise hain, cousins nahi.

## Hal tak pahuncho

### Example 1: teen laddoo, do favourite, aur koi cousin nahi

n = 3, k = 2, m = 2 lo. Tareeke (0,3), (1,2), (2,1), (3,0) hain, products 0, 2, 2, 0. Jod 4, aur C(4, 3) = 4.

**Kyun ye example?** Isse formula un numbers par check hota hai jo haath se likhe ja sakte hain.

### Brute force

Har bantwara banao aur guna karo. Das laakh laddoo me tareeke ek-ek karke gine nahi ja sakte.

### Optimal

Product kuch ginta hai: har favourite apne laddoo me se ek par nishaan lagaye, uske tareeke. To jawab har favourite ke ek nishaan wale bantware ginta hai. `x` laddoo wale nishaan lage favourite ke paas nishaan se pehle ek dher aur baad me ek dher hai, milakar `x - 1`, aur aisa har joda theek ek nishaan deta hai. To `k + m` dher `n - m` laddoo baant-te hain. Stars and bars se `C(n+k-1, k+m-1)`. 2·10^6 tak factorials ek baar banao.

## Code likho

Input padho, `totalJoy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:favourite-cousins-laddoo-joy-s-run]]

Time complexity O(N + t), N is the largest n + k hai aur extra space O(N) hai.

Aam galti: sirf wo bantware ginna jinme koi favourite khaali nahi, jo products ko bhool jaata hai.

**Products jodne hon to dhoondo ki product kya ginta hai.**
