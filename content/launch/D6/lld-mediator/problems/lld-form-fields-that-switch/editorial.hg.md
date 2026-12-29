## Samasya

**Fields ek doosre ko on off karein, jabki har field sirf apne mediator ko jaanta hai.**

```text
Input                    Output
8                        yes
field country            yes
field state              yes
is state country india   country=- state=off
show                     no
set state goa            yes
set country india        yes
set state goa            country=india state=goa
show
```

country khaali hai, isliye rule state ko off karta hai aur wo `goa` nahi leta. `india` ke baad form use on karta hai.

## Samasya samjho

- Field apna jawab khud deta hai: value, on ya off, aur value doosri ho to ek khabar.
- Fields ke beech ka sab kuch form ka kaam hai. Rule ek sawaal wala object hai, isliye program aise rules la sakta hai jo tumne nahi dekhe.
- Khabar sabse aakhir mein aati hai, kyunki khabar milte waqt form field ko dekhta hai.

> **Note:** Ye sunne wala mediator hai: saathi khabar dete hain, wo tay karta hai.

## Hal tak pahuncho

### Example 1: hostel ka chhutti form

guardian ko reason chahiye, phone ko guardian. Sab bhare hain. reason khaali hota hai aur khabar deta hai. Form guardian ko off karta hai; uski value jaati hai, isliye guardian bhi khabar deta hai. Form phone ko off karta hai. "reason aur phone" par kisi ne ek line bhi nahi likhi.

**Kyun ye example?** Chain do chhote rules aur ek sachchi khabar se ban jaati hai.

### Brute force

country hi state field ko rakhe aur on off kare. Is form mein chalta hai, par ab country bina state wale form mein kaam nahi aata, aur das fields mein rules das classes mein bikhar jaate hain.

### Optimal

Saare links (target, source, rule) form mein hain. Khabar par wo us source ke har target ke saare rules se poochta hai aur `setEnabled` call karta hai. Source hamesha target se pehle hai, isliye badlaav sirf aage jaata hai aur ruk jaata hai.

```text
  «interface»            tells            «interface»
   Mediator  <-------------------- Field     Rule
  changed(name)            name, value,    allows(value)
      ^                    enabled,          ^   ^   ^
      |                    setValue,         |   |   |
     Form ---- 0..* -----> setEnabled       Is IsNot Filled
  addField, field, addRule                  (the program's)
      |
      +--- 0..* (target, source, Rule)
```

## Code likho

Ek `Form` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r²) for a change at worst hai aur extra space O(f + r) hai.

Aam galti: Off hote field ko bina khabar ke khaali karna. Value chali gayi, par kisi ko pata nahi chala, aur uske peeche ke fields purane jawab ke saath on rehte hain.

**Har object apna badlaav khud bataye, aur objects ke beech ke rules ek jagah rakho.**
