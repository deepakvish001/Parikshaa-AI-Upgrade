## Samasya

**Inbox se teen tarah ke sawaal poocho, aur message ki classes waisi hi rahein.**

```text
Input                  Output
7                      1 3
text asha 2 bus exam   asha john meena ravi
voice ravi 12          asha:bus+exam ravi:[12s] meena:exam john>ravi:[12s]
text meena 1 exam
forward john 2
search exam
people
export
```

Word message 1 aur 3 mein hai. Forward mein voice hai, isliye wo nahi milta, aur uski line mein sender, nishaan aur andar ki line hai.

## Samasya samjho

- Message ki classes ko kabhi pata nahi chalta ki search ya export kya hai.
- Forward visitor ko aage nahi bhejta, kyunki sawaal alag hain: count bahar rehta hai, search andar jaata hai.
- Andar ka message forward ka hissa hai, uski apni jagah nahi hoti.

> **Note:** Visitor apni hi class ka doosra visitor helper ki tarah istemal kar sakta hai.

## Hal tak pahuncho

### Example 1: class group ke teen messages

Jagah 1 par voice hai. Jagah 2 par `hi` ke forward ka forward hai. `hi` ke liye search ek helper banata hai, helper ek aur banata hai, aur use text mil jaata hai. Har helper haan bolta hai, aur jagah 2 ek baar likhi jaati hai. Jagah 3 par bina `hi` wala text hai.

**Kyun ye example?** Gehraai do hai, phir bhi bahar wala search ek hi jagah aage badhta hai.

### Brute force

Messages par loop chalao aur har ek ki class poocho. Forward ke andar wahi sawaal phir chahiye, aur uske andar ek baar aur. Teen sawaal matlab aisi teen seedhiyan.

### Optimal

Har sawaal ki ek class, har kism ka ek method. `accept` bina class check ke method dhoondh leta hai. Forward ke liye naya visitor `inner` par jaata hai, aur uska jawab ek jagah ya ek line banta hai. Naye object ke apne counters hain, isliye kuch nahi milta-julta.

```text
 Inbox ---0..*---> «interface» Message      «interface» MessageVisitor
 add, visit          accept(visitor) -----> visitText, visitVoice,
                      ^     ^     ^         visitForward
                      |     |     |            ^      ^      ^     ^
                   Text   Voice  Forward       |      |      |     |
                                   |         Count Search Export People
                                 inner                      (the program's)
                                   v
                                Message
```

## Code likho

Ek `Inbox` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: Usi visitor ko `inner` par bhej dena. Uska jagah wala counter aage badh jaata hai, aur baad ka har jawab khisak jaata hai. `PeopleVisitor` ke liye ye theek hai, kyunki wo sirf jama karta hai.

**Andar jaane ka raasta visitor ko chunne do, aur andar ke liye alag counters do.**
