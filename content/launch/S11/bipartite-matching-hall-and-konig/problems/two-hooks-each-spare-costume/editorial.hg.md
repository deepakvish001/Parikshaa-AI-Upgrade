## Samasya

**Har actor ke baad batao ki wo liya ja sakta hai ya nahi, aur kitne costumes bina pehne reh sakte hain.**

```text
Input   Output
4 4     1 4
1 2     1 2
1 2     1 2
3 4     0 2
2 1
```

Pehle do actors costumes 1 aur 2 share karke unhe bhar dete hain. Teesra 3 aur 4 par ek group banata hai jisme ek jagah khaali hai. Chauthe ko apna group full milta hai.

## Samasya samjho

- `a_i` aur `b_i` hi wo costumes hain jo actor `i` ko fit aate hain.
- Actor lene se ye tay nahi hota ki kaun kya pehnega. Sirf actors ka set tay rehta hai.
- Spare ka matlab: pehnane ke kam se kam ek sahi tareeke me wo costume bina pehne rahe.

> **Note:** Actors ko ek-ek karke costume pakka de dena galat hai, kyunki baad wala actor pehle walon ko badalne par majboor kar sakta hai.

## Hal tak pahuncho

### Example 1: ek path jo band ho jaata hai

3 costumes aur actors (1,2), (2,3), (3,1) lo. Pehle do ke baad group me 3 costumes aur 2 actors hain: teeno me se koi bhi bina pehne reh sakta hai, to spare 3 hai. Teesra actor group ko full kar deta hai aur spare 0 ho jaata hai.

**Kyun ye example?** Isse dikhta hai ki poora group ek saath spare hota hai ya nahi hota.

### Brute force

Har actor par shuru se matching chalao, aur har costume hata kar phir se. 50000 actors par ye time limit se bahut bahar hai.

### Optimal

Costumes ko vertices aur actors ko edges maano. Group ke har actor ko usi group se apna costume chahiye, to `v` costumes wale group me zyada se zyada `v` actors aate hain, aur `v` tak hamesha pehnaye ja sakte hain. Connected group me kam se kam `v - 1` actors hote hain. Theek `v - 1` hon to wo tree hai, aur kisi bhi chune hue costume ko root banakar khaali chhod sakte hain. Isliye union-find size aur full flag rakhta hai, aur spare ginti un groups ke size ka jod hai jo full nahi hain.

## Code likho

Input padho, `dressActors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-hooks-each-spare-costume-run]]

Time complexity O((n + m) · α(n)) hai aur extra space O(n) hai.

Aam galti: actor ko sirf is liye wapas bhejna ki uske dono costumes pehle se ek hi group me hain.

**Jab har ek ke paas do choices hon, to har component me edges ko vertices se milao.**
