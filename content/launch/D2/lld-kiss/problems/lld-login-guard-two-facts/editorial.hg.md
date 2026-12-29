## Samasya

**Kitni bhi galat koshish ke baad, kitne bhi time ke liye account lock karo, aur batao lock kitna bacha hai.**

```text
Input             Output
8                 wrong
guard asha 2 10   wrong
wrong asha 5      locked
wrong asha 8      6
wrong asha 12     0
left asha 12      in
left asha 18      wrong
right asha 18
wrong asha 20
```

Do galat koshish `asha` ko second 8 se second 18 tak lock karti hain. 12 par 6 second bache hain, aur 18 par sahi password andar jaata hai.

## Samasya samjho

- Lock ke dauraan ki koshish kuch nahi badalti.
- Sahi password ginti saaf karta hai, par lock kabhi nahi kholta.
- Lock ke baad ginti 0 se shuru hoti hai.

> **Note:** Flag tabhi rakhna chahiye jab uske sawaal ka jawab kisi aur cheez se na mile.

## Hal tak pahuncho

### Example 1: limit 3, wait 5

1, 2 aur 4 par galat koshish se ginti 1, 2 aur 3 hoti hai. 4 par lock ka ant 9 ho jaata hai aur ginti wapas 0. 8 ki koshish 9 se pehle hai, isliye `locked`. 9 par galat koshish ginti 1 karti hai.

**Kyun ye example?** Sirf do number ke saath lock ki poori zindagi dikh jaati hai.

### Brute force

Har galat koshish ka ek flag rakho aur lock ke liye aur. 20 ki limit par 20 flags lagenge. Aur har flag ko sahi waqt par wapas palatna padta hai, warna do flags alag kahani sunaate hain.

### Optimal

Ginti aur `lockedUntil` rakho. `now` us second se pehle ho to guard lock hai, isliye time khatam hone par kuch band nahi karna padta. `secondsLeft` ek ghataav hai, aur `tryLogin` bhi usi ko istemal karta hai: time ka niyam ek hi baar likha hai. Ye shape sahi hai kyunki baaki har sawaal in do baaton se nikalta hai, aur ye kabhi aapas mein alag nahi bol sakti.

```text
  LoginGuard
  ---------------------------------
  limit, wait          (never change)
  wrongTries           (a count)
  lockedUntil          (a second)
  ---------------------------------
  tryLogin(right, now)
  secondsLeft(now)
```

## Code likho

Ek `LoginGuard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a try hai aur extra space O(1) hai.

Aam galti: Lock shuru hone ke baad bhi ginti rakhna. Tab wait ke baad pehli galat koshish hi account phir lock kar deti hai.

**Kam se kam baatein store karo, aur baaki tab nikalo jab poocha jaaye.**
