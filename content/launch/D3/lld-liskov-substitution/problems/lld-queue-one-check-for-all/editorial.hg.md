## Samasya

**Sirf vaade se ek check likho, aur har queue ko use paas karao.**

```text
Input                    Output
7                        in
new bounded 2            in
offer bill               2
offer map                bill
size                     order
take                     ok
check stack 5 bill map
check plain 5 bill map
```

Limit 2 mein do jobs aa jaate hain. Stack `bill` se pehle `map` deta hai, isliye step 2 `order` kehta hai. Plain queue teeno steps paas karti hai.

## Samasya samjho

- `offer` ke do imaandaar jawab hain, aur check ko dono maanne chahiye.
- Check kya maang sakta hai ye vaade se aata hai, queue ki kind se kabhi nahi.
- Teen steps teen vaade dekhte hain: gina gaya, kram mein, sach mein gaya.

> **Note:** Jo test kisi type ke har child par chale use contract test kehte hain. Naye child ko wo muft mein milta hai.

## Hal tak pahuncho

### Example 1: coaching centre ka printer

Limit 2 wali bounded queue ko `a`, `b`, `c` milte hain. Wo do leti hai aur `c` ko mana karti hai, aur size 1, 2, 2 hota hai. Check `a` aur `b` nikaalta hai, phir khaali text, aur `ok` return karta hai.

**Kyun ye example?** Check ke beech mein ek inkaar hota hai, aur wo phir bhi galti nahi hai.

### Brute force

Har queue ka alag test. Girane wali queue ka author expected result mein likh deta hai "teesra job gaya", aur test us galti ki raksha karta hai.

### Optimal

Dono queues ke paas apni `PlainQueue` hai aur wo `offer` mein ek niyam jodti hain: bhari na ho, ya wo naam pehle se ruka na ho. Niyam na kahe to wo false kehti hain. `QueueCheck` accept hue jobs rakhta hai aur queue ko us list se milata hai.

```text
   QueueCheck ------------> «interface» JobQueue
   firstBroken(queue, jobs)  offer, take, size
                              ^    ^    ^    ^
                              |    |    |    |
                   PlainQueue-+    |    |    +-the program's
                     ^   ^         |    |      own queues
                     |   |         |    |
                     |   +-- BoundedQueue |
                     +------------- NoRepeatQueue
                     (each owns a PlainQueue)
```

## Code likho

Ek `QueueCheck` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(j) for a check hai aur extra space O(j) hai.

Aam galti: Dobara aaye job ke liye true return karna "kyunki wo pehle se hai". Caller ab do jobs ka intezaar karta hai, aur nikalta ek hai.

**Child na keh sakta hai, par uski haan ka matlab wahi hona chahiye jo parent mein hai.**
