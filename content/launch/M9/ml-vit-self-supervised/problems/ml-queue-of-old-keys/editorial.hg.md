## Samasya

**Kuch training steps chalao jinmein naye views ring mein rakhi keys se compare hote hain, aur doosra model dheere dheere pehle ke peeche chalta hai.**

```text
Input       Output
1           0.000000 0.882275 2.068580
3 2 2 2 3   0
0.5 1 1     0.000000 1.000000
1 0         0.995211 -0.097754
0 1         -0.691130 0.722731
3 4
0 2
4 3
0 1
1 0
0 1
2 0
0 5
0 1
1 1
3 0
-1 1
```

Step 1 ko khaali ring milti hai aur loss 0 hai. Baad mein teen slots ki ring mein do alag steps ki keys hoti hain, aur step 3 ki aakhri key slot 2 mein jaati hai.

## Samasya samjho

- Loss us ring se banta hai jo is step ki keys se pehle thi.
- Keeper us asker ke peeche chalta hai jo abhi abhi seekha hai.
- Khaali slots hissa nahi lete; wo zero keys nahi hain.

> **Note:** Asli training mein ring mein dasiyon hazaar keys hoti hain aur `m` lagbhag 0.999 hota hai. Ring memory leti hai par gradient nahi.

## Hal tak pahuncho

### Example 1: 5 slots ki ring, har step 3 keys

Step 1 slots 0, 1, 2 bharta hai. Step 2 slots 3, 4 aur phir 0. Step 3 slots 1, 2, 3. Agla slot 4 hai, aur slots 4 aur 0 mein abhi bhi step 2 ki keys hain, sabse purani.

**Kyun ye example?** Batch ring ko poora divide nahi karta, isliye ek likhai ring ke ant par do tukdon mein kat jaati hai. Jo code ek seedha tukda likhta hai wo theek yahin toot-ta hai.

### Brute force

Ek baar mein ek tasveer aur ring ki ek key lo. 60 steps, 60 tasveerein aur 16 numbers wali 2000 keys par ye 100 million se zyada multiplications hain, plain Python ke liye bahut dheema.

### Optimal

Ring ko ek array rakho, saath mein agla slot aur bhare slots ki ginti. Unit rows ke poore batch ko bhare hisse se multiply karo, apna score aage lagao aur ek softmax lo. Uske shares se loss aur har row ki galti milti hai; ek aur product se asker ka poora badlaav. Phir keeper peeche chalta hai, aur keys modulo `Q` gine slots mein likhi jaati hain.

## Code likho

Input padho, `train_with_ring` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S n (Q d + D d)) hai aur extra space O(Q d) hai.

Aam galti: Loss se pehle keys rakh dena. Tab har tasveer ko apni hi key anjaanon mein milti hai aur use usse door dhakela jaata hai.

**Yahan kram hi sab kuch hai: padho, loss, seekho, peeche chalo, rakho.**
