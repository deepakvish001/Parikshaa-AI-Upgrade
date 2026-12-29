## Samasya

**Light ko teen colours mein ghumao, har ek apne ticks tak rahe, aur ek colour haath se lagane ka raasta ho.**

```text
Input             Output
8                 RED 3
new chowk 3 2 1   RED 1
show chowk        GREEN 2
tick chowk 2      RED 3
show chowk
tick chowk 1
show chowk
tick chowk 3
show chowk
```

RED ke 3 ticks hain. 2 ke baad 1 bachta hai, aur ek aur se GREEN 2 ke saath aata hai. Agle 3 ticks GREEN ke 2 aur YELLOW ka 1 hain, isliye RED 3 ke saath wapas hai.

## Samasya samjho

- State ek jodi hai: kaun sa colour, aur uske kitne ticks bache. Ek ke bina doosra kaafi nahi.
- Times constructor ke baad kabhi nahi badalte. Wo setting hain, state nahi.
- Colour ka aakhri tick beette hi agla colour aa jaata hai. Isliye `left()` kabhi `0` nahi kehta.

> **Note:** "Iske baad wo" wala niyam aur abhi ka colour milkar ek chhoti state machine bante hain.

## Hal tak pahuncho

### Example 1: school ka gate

Times 2, 5 aur 1 hain. 1 tick ke baad RED ka 1 bachta hai. Police wale GREEN lagate hain: 5 baaki. 5 ticks ke baad YELLOW 1 ke saath, aur 1 aur ke baad RED 2 ke saath.

**Kyun ye example?** Jump RED ke beech mein aata hai, aur light naye colour se aage ghoomti hai.

### Brute force

`tick` mein har colour ka `if` likho, number aur agla colour andar. Phir teeno numbers `jump` mein ek baar aur likho. Ek time badla to dono jagah yaad rakhni padegi.

### Optimal

Time ko colour se nikaalo. `jump` colour lagata hai aur uske saare ticks deta hai. `tick` ek tick kam karta hai aur zero par agle colour ke saath `jump` call karta hai. Isse jodi hamesha ek hi jagah badalti hai, aur dono hisse hamesha mel khaate hain.

```text
   Signal ---------------------> «enum» Colour
   - hold: Colour -> ticks  1    RED
   - colour, left                GREEN
   + colour(), left()            YELLOW
   + tick(), jump(colour)

   RED --> GREEN --> YELLOW --> RED   (when no tick is left)
```

## Code likho

Ek `Signal` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a tick hai aur extra space O(1) hai.

Aam galti: Colour badalna par purane ticks chhod dena. Phir light GREEN utni der dikhati hai jitna RED ka bacha tha.

**Jo cheezein saath badalni chahiye, unhe ek hi method badle.**
