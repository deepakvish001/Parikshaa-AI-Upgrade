## Samasya

**Har combination ke liye alag class likhe bina add-ons ko aazadi se kaise milayein?**

```text
Input         Output
6             30
new cart FT   cart fuel=30 sold=0
new bus -     plain
fuel 1 30     none
show 1
has 2
fuel 2 5
```

`cart` `Ticketed(Fuelled(Vehicle))` hai, to fuel sold se pehle likha jaata hai. `bus` saadha `Vehicle` hai.

## Samasya samjho

- Letters baayein se daayein lagte hain, to aakhri letter sabse bahar ki class hai.
- Vehicle ko wo method nahi milna chahiye jo usne maanga hi nahi.

> **Note:** program har letter string ki ek class banata hai aur usse kai vehicles banata hai.

## Hal tak pahuncho

### Example 1: do layers

`TD` ke liye chain `Vehicle`, phir ticket layer, phir delay layer hai. Delay layer ka `describe` ticket layer se poochta hai, jo `Vehicle` se poochta hai. Text andar se bahar badhta hai: naam, sold, late.

**Kyun ye example?** text ka order chain se aata hai, mixins se nahi.

### Brute force

Teen add-ons ke har chunav aur order ke liye alag class likho. Ye copy kiye code wali solah classes hain, aur chautha add-on aaye to bahut aur chahiye.

### Optimal

Mixin `class extends Base` lautane wala function hai. Uska number class field hai, to har object ka apna hota hai. `describe` `super.describe()` ke saath apna hissa lautata hai, aur `reset` apna number saaf karne ke saath `super.reset()` call karta hai. Har naya method sirf nayi class ke prototype par rehta hai.

## Code likho

Ek `Fuelled` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: number ko class ke bahar ek variable mein rakhna, jo us class ke saare objects share karte hain.

**Mixin ek layer jodta hai, aur `super` neeche ki layers zinda rakhta hai.**
