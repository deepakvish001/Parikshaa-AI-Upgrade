## Samasya

**Ek shelf ke har reader ko aisi jagah do jise koi aur na hila sake.**

```text
Input            Output
9                gita
add hall gita    atlas
add hall atlas   no
walk asha hall   none
next asha        gita
next asha
more asha
next asha
restart asha
next asha
```

Asha dono kitaabon ke aage nikal jaati hai, isliye `more` `no` hai aur `next` `none`. `restart` uski jagah 0 karta hai, aur `gita` phir aati hai.

## Samasya samjho

- Shelf par kitaabon ki ek list hai, par jagah utni hain jitne readers.
- `fork()` ko naya object banana hai. Ek walk ke do naam phir bhi ek hi jagah hain.
- Walk asli list ko dekhta hai, isliye nayi kitaab ki khabar readers ko deni nahi padti.

> **Note:** Isi wajah se iterator pattern mein jagah collection ke bahar rakhi jaati hai.

## Hal tak pahuncho

### Example 1: ek shelf par do dost

Shelf par a, b, c hain. Pehla reader a aur b leta hai, doosra a. Unki jagah 2 aur 1 hain. Pehle ka fork 2 se shuru hokar c leta hai, to uski jagah 3 hai. Pehla abhi bhi 2 par hai aur use bhi c milti hai.

**Kyun ye example?** Ek list par teen jagah dikhati hain ki shelf mein rakha ek number kabhi kaafi nahi ho sakta.

### Brute force

Har reader ke liye list copy karo. Readers alag rehte hain, par har shuruaat yahan 30 kadam tak leti hai aur lambi shelf par bahut zyada, aur baad mein judi kitaab chhoot jaati hai.

### Optimal

`BookWalk` ke paas shelf ki list ka reference aur ek number hai. `next()` us number par padhta hai aur ek jodta hai. `fork()` wahi list aur is waqt ka number naye object ko deta hai. `Bookshelf` nahi jaanti ki kitne readers hain, aur use jaanna bhi nahi hai.

```text
     Bookshelf ------- makes ------> BookWalk
     add(title)                      hasNext, next
     walk()                          restart, fork
         |                            |  place (its own)
         | owns                       |
         v                            |
     list of titles <--- looks at ----+

     reader asha: place 3      reader ravi: place 0
```

## Code likho

Ek `Bookshelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for each call hai aur extra space O(1) for a walk hai.

Aam galti: Abhi ki jagah ko `Bookshelf` ka field bana dena. Ek reader ke saath theek chalta hai. Do hon, ya loop ke andar loop ho, to wo ek doosre ko dhakelte hain aur kitaabein chhoot jaati hain.

**Ek collection par kai walks ho sakte hain, isliye jagah walk ki hoti hai.**
