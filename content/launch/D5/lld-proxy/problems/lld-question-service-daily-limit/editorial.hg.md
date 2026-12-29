## Samasya

**Har user ki aaj ki poori hui calls gino aur limit par roko, service ke hi interface ke peeche.**

```text
Input               Output
8                   mira/sum
limiter free 2      mira/map
ask free mira sum   limit
ask free mira map   om/sum
ask free mira sum   2
ask free om sum     1
used free mira      mira om
refused free mira
top free 5
```

mira ki do calls gini gayi, isliye teesri ko `limit` milta hai aur wo service tak nahi pahunchti. om ki ginti alag hai.

## Samasya samjho

- Limit ho ya na ho, service wahi rehti hai; callers bhi.
- Proxy do baar faisla karta hai: call se pehle ki jaane dein ya nahi, uske baad ki ginein ya nahi.
- Gini hui calls ek din ki hain, roki hui calls object ki poori zindagi ki.

> **Note:** Mehnge object ke istemal ka dhyaan rakhne wale proxy ko aksar smart reference kehte hain, yahan rate limit ke saath.

## Hal tak pahuncho

### Example 1: hostel ka laundry desk

Limit 1 hai. Dev tab poochta hai jab desk busy hai: kuch gina nahi jaata. Wo phir poochta hai aur kaam ho jaata hai, teesri baar `limit` milta hai. Agle din uske 0 used aur 1 refused hain.

**Kyun ye example?** Isme har haalat aati hai: busy, kaam hua, roka gaya, aur naya din.

### Brute force

Saari calls ki list rakho aur har sawaal par use gino. Jawab sahi hain, par ek saal baad har call saal bhar ki calls par chalti hai.

### Optimal

Ek din ki ginti table mein rakho, us din ke number ke saath. Ek chhota private method din ko clock se milata hai aur zaroorat ho to table khaali karta hai, aur ginti padhne wala har method usi se guzarta hai. Roki hui calls ki apni table hai jo kabhi khaali nahi hoti. Sab kuch object mein hai, isliye doosra limiter saaf shuru hota hai.

```text
   caller ----> «interface» Answers <-------------+
                 ask(user, question)              | real
                   ^               ^              |
                   |               |              |
           DoubtService       LimitedAnswers -----+
           (the program's)    used, refused, topUsers
                                   |
                                   v
                           «interface» Clock
                               today()
```

## Code likho

Ek `LimitedAnswers` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call, O(u log u) for the top users hai aur extra space O(u) for u users hai.

Aam galti: Clock sirf `ask` ke andar dekhna. Tab `used` aur `topUsers` kal ke number dikhate hain jab tak koi sawaal na pooche.

**"Kaunsa din hai" ka jawab ek private method ko dene do, aur ginti sirf usi ke through padho.**
