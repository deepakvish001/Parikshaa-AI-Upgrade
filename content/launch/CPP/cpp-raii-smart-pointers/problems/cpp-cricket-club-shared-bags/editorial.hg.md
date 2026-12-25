## Samasya

**Kai members ko ek bag ka owner kaise banayein, aur aakhri ke jaate hi bag destroy kaise ho?**

```text
Input    Output
3 4      11 1 1
1 1 11   11 2 1
2 2 1    -1 0 1
3 1      -1 0 0
3 2
```

Member 2 member 1 ka pointer copy karta hai, to count 2 hai. Member 1 jaata hai aur bag rehta hai. Member 2 ke jaate hi count 0 ho jaata hai aur bag destroy hota hai.

## Samasya samjho

- `join` wahi object share karta hai, same id wala naya bag nahi.
- `Bag::alive` objects ginta hai, to same id wale do bags do hi hain.

> **Note:** bina bag wale member ko join karne ka matlab apna bag chhodna bhi hai.

## Hal tak pahuncho

### Example 1: doston ki chain

Member 1 bag 3 leta hai. Members 2 aur 3 ek ek karke join karte hain: teen owners. Member 1 jaata hai: do owners, ek bag zinda. Members 2 aur 3 jaate hain: bag khatam.

**Kyun ye example?** bag tab tak jeeta hai jab tak koi bhi owner hai, sirf kharidne wale tak nahi.

### Brute force

Har member ka bag number rakho, loop se matching numbers gino, aur count 0 ho to bag delete karo. Har baar `n` steps lagte hain aur har change par check chahiye.

### Optimal

Har member ka ek `shared_ptr<Bag>` sab kar deta hai. `make_shared` se buy, assignment se join, `reset` se leave, aur `use_count` se `holders`. `other` ke paas bag na ho to khaali pointer assign karna hi sahi hai, isliye `join` mein koi test nahi chahiye.

## Code likho

Ek `KitRoom` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: `use_count` poochne se pehle pointer ki local copy banana, jisse ek zyada aata hai.

**`shared_ptr` ki har copy ek aur owner hai.**
