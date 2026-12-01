31 students ki ek class monitor ke liye vote karti hai. Kya kisi ko aadhe se zyada votes mile? Counts ka hash map O(n) memory leta hai. **Boyer-Moore majority vote** ko sirf ek candidate aur ek counter chahiye.

```text
cand = none, cnt = 0
for v in votes:
    if cnt == 0: cand = v, cnt = 1
    elif v == cand: cnt = cnt + 1
    else: cnt = cnt - 1
```

Jodi banana socho. Candidate ke khilaaf har vote uske 1 vote ko kaat deta hai. n/2 se zyada votes wali value poori nahi kat sakti, kyunki baaki saare votes milkar bhi kam hain. To wahi khadi rehti hai.

Par loop hamesha kisi candidate par khatam hota hai, majority na ho tab bhi. Isliye **verify pass** chahiye: candidate ko phir se gino, aur use tabhi maano jab ginti n/2 se zyada ho. **Worked example 3** dono cases dikhata hai. `BABCBBAB` 8 me se 5 votes ke saath B deta hai: majority. `PQRPQRP` P deta hai, par 7 me se sirf 3: koi majority nahi. Verify pass ke bina P galti se jeet jaata.

**n/3 roop.** Zyada se zyada 2 values ke n/3 se zyada votes ho sakte hain, kyunki 3 ko n se zyada votes chahiye honge. To 2 candidates aur 2 counters rakho. Jo vote kisi se match na kare, jab dono counters 0 se upar hon, wo har ek ka 1 vote kaat deta hai. Ant me dono ko phir gino. `KKLMNOPQ` candidates P aur Q par khatam hota hai, har ek ke 1 asli vote ke saath. K ke 8 me se 2 hain, jo 8/3 se zyada nahi. To jawab none hai.

Aam taur par k - 1 candidates n/k se zyada votes wali har value pakad lete hain, O(n · k) time aur O(k) memory me.
