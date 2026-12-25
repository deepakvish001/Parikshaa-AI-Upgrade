## Samasya

**Zyada se zyada actors ko costume do, aur un tareekon me seniors ko order se sabse chhote numbers do.**

```text
Input   Output
4 3 7   3
1 1     1 3 2 0
1 2
2 1
2 3
3 2
4 2
4 3
```

3 costumes me zyada se zyada 3 actors. Actor 1 costume 1 leta hai, isse actor 2 ko 3 lena padta hai aur 2 actor 3 ke liye bachta hai.

## Samasya samjho

- Pehle ginti, uske baad hi seniority.
- Senior kisi junior ko costume wale group se bahar kar sakta hai agar koi aur junior uski jagah le le.
- `0` matlab costume nahi, aur ye sabse bura choice hai.

> **Note:** Usual augmenting code ye order nahi deta, kyunki baad wala actor pehle walon ko doosre costumes par bhej deta hai.

## Hal tak pahuncho

### Example 1: teesre actor ke zariye swap

Actor 1 ke paas costume 2 hai par 1 bhi fit aata hai. Actor 2 ke paas 1 hai aur kuch aur fit nahi. Actor 3 bina costume ke hai aur 2 fit aata hai. Actor 1 ko 1 do: actor 2 bahar, aur actor 3 khaali hua costume 2 le leta hai. Ginti 2 hi rehti hai.

**Kyun ye example?** Isse dikhta hai ki maalik ka hilna zaroori nahi; koi aur ginti poori kar sakta hai.

### Brute force

Har tareeka try karna exponential hai. Har actor aur costume ko nayi matching se test karna bhi arabon steps leta hai.

### Optimal

Ek maximum matching nikaalo. Actor `i` ke liye, jiska costume `old` hai, khaali costumes aur `old` se juniors par ulti search karo: kaun hil sakta hai aur kya koi bina costume wala junior pahunchta hai. `old` se chhota costume `c` tab chalta hai jab wo khaali ho, ya bina costume wala junior pahunche, ya uska maalik hil sake. Pehla aisa `c` lo, ek augmenting path se matching theek karo, aur use lock karo. Bina costume wala actor koi bhi unlocked costume le sakta hai, kyunki maalik bas bahar ho jaata hai.

## Code likho

Input padho, `castBySeniority` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:senior-actor-gets-smallest-cos-run]]

Time complexity O(n · (n + m + k)) hai aur extra space O(n + m + k) hai.

Aam galti: sirf ye poochhna ki `c` ka maalik hil sakta hai ya nahi.

**Ek-ek karke pakka karo, aur ek hi search se saare choices test karo.**
