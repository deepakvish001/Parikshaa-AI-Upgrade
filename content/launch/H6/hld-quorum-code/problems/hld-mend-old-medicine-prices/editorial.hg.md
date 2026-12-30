## Samasya

**Har read ka jawab uske pehle `r` replies se do, aur jo node purani copy ke saath dikhe use sabse nayi copy do.**

```text
Input            Output
8                a answer 45 v7
2                a mend 3 to 45 v7
start a          a mend 2 to 45 v7
reply a 3 5 40   b failed
reply a 1 7 45
reply a 2 6 42
start b
reply b 1 4 90
close b
```

Doosre reply par read `a` ko versions 5 aur 7 pata hain. Wo 7 se jawab deta hai aur node 3 ko theek karta hai. Node 2 baad me version 6 ke saath aata hai aur use turant version 7 milta hai.

## Samasya samjho

- Jawab ek baar diya jaata hai. Theek karna read ke close hone tak chalta hai.
- Jawab us copy se purana ho sakta hai jo der ka reply dikhaye. Dukaan ko daam mil chuka hai; nodes ab bhi theek ho sakte hain.
- Jis read ko kam replies mile wo koi vaada nahi karta, isliye kuch theek bhi nahi karta.

> **Note:** Padhte samay theek karna sirf unhi copies ke kaam aata hai jo padhi jaati hain. Jis dawa ko koi nahi poochta wo purani rehti hai.

## Hal tak pahuncho

### Example 1: khabar jo der se aati hai

`r` 2 lo. Node 8 version 3 ke saath aata hai, node 5 bhi version 3 ke saath: jawab version 3 hai, theek karne ko kuch nahi. Node 6 version 1 ke saath aata hai aur 3 par laaya jaata hai. Node 7 version 4 ke saath aata hai: ab nodes 5, 6 aur 8 sab peeche hain, aur har ek ko version 4 milta hai.

**Kyun ye example?** Node 6 abhi abhi theek hua tha aur phir peeche hai. Dono baatein sirf wahi table dikhati hai jisme likha ho ki ab kis node ke paas kya hai.

### Brute force

Replies ki list rakho aur har reply par sab kuch phir se nikalo. 20 nodes par ye ho jaata hai, par niyam bahut si tulnaon me chhup jaata hai.

### Optimal

Har khule read ke liye sabse nayi copy aur node se version ki table rakho. Reply number `r` se aage ek hi kadam sab karta hai: usse neeche ke har node ko sabse nayi copy bhejo, aur wahi table me likho.

## Code likho

Ek `Reader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) for each reply, m nodes in the read hai aur extra space O(m) for each open read hai.

Aam galti: Jawab ke baad read ko phenk dena. Der se reply karne wale nodes aksar wahi hain jo bimaar ya door the, isliye theek purani copies hi chhoot jaati hain.

**Jawab ko sirf `r` replies chahiye; repair ko sabki sunni chahiye.**
