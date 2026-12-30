## Samasya

**Poll ya push, seconds, edges aur origins aise chuno ki saare phones aakhri raid time par dekhein aur budget me rahein.**

```text
Input
2
{"viewers": 500000, "joiners": 300000, "late_s": 10, "burst": 2, "answers": 600, "edge_ops": 20000, "edge_conns": 100000, "origin_ops": 2000, "edge_price": 20, "origin_price": 30, "budget": 225}
{"viewers": 500000, "joiners": 300000, "late_s": 10, "burst": 2, "answers": 600, "edge_ops": 20000, "edge_conns": 100000, "origin_ops": 2000, "edge_price": 20, "origin_price": 30, "budget": 215}

Output
{"push": 0, "every": 7, "keep": 3, "edges": 8, "origins": 2}
edge:ok origin:ok fresh:ok cost:ok
null
no design
```

score 10 s purana chalega, isliye dheema poll kaafi hai, aur inme se 3 seconds edge ko dene se ek origin bachta hai.

## Samasya samjho

- Phones ka load edges par aata hai, edges ka origins par. Zyada edges yaani peeche zyada kaam.
- Poll me score ki umar ke do hisse hain, `every` aur `keep`, aur dono alag kind ke servers bachate hain.
- Push me updates ki ginti maayne rakhti hai, poll me nahi.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design par wahi raid chalata hai.

## Hal tak pahuncho

### Example 1: wahi bheed, do jawab

Maan lo 100000 phones ko score 5 s late chalega. 1 update ka push 5 s me 100000 operations hai, yaani har second 20000. Har 4 s ka poll har second 25000 banata hai, isliye push halka hai. Raid se 3 updates bane to push ko har second 60000 chahiye aur poll ko ab bhi 25000.

**Kyun ye example?** Koi bhi tareeka hamesha behtar nahi. Kitni der chalegi aur kitne updates hain, yahi tay karta hai.

### Brute force

Ranges me 2 × 60 × 61 × 500 × 49 design hain, 17 crore 90 lakh se zyada.

### Optimal

Sabse achhe push aur sabse achhe poll ka daam nikaalo. Push me burst aur connections dono edges ki ek ginti maangte hain; badi wali lo. Poll me `every` ki har value dekho aur bache hue saare seconds `keep` ko do, kyunki lamba `keep` kisi aur cheez ko kabhi nahi bigaadta. Phir sabse kam edges lo, kyunki ek extra edge paisa bhi leta hai aur origins se bhi zyada maangta hai. Unki ginti se origins milte hain, aur ek extra.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(late_s) hai aur extra space O(1) hai.

Aam galti: Saare seconds phones ko de dena, taaki edge kuch na rakhe. Tab har poll seedha origins tak jaata hai, theek usi waqt jab bheed sabse badi hai.

**Jitne seconds mile hain unhe phone aur edge me baanto, aur pehle poocho ki ek raid me sach me kitne updates bante hain.**
