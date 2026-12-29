## Samasya

**Artists aur albums aise delete karo ki sirf wahi jaaye jo aage reh nahi sakta.**

```text
Input               Output
14                  yes
artist mira         yes
artist kabir        yes
album dawn mira     yes
album dusk kabir    yes
track rain dawn     yes
track moon dusk     yes
comp best           yes
include rain best   yes
include moon best   dawn best
albums mira         yes
delartist mira      moon
tracks best         no
has dawn            moon
all
```

Rain sirf Mira ka tha, isliye wo jaata hai, compilation se bhi. Moon ka apna artist hai aur wo wahin rehta hai.

## Samasya samjho

- Apna album ek artist par tika hai: uske saath khatam hota hai.
- Track do groups par tika hai: uske artists aur use rakhne wale albums. Jab tak dono khaali nahi, wo rehta hai.
- Compilation sirf jama karta hai. Jo track kahin aur rehta hai use wo khatam nahi karta.

> **Note:** Yahan maalik hona life ka niyam hai, ye nahi ki kisne kise banaya.

## Hal tak pahuncho

### Example 1: shaadi wale band ke gaane

Raju ke album mein `dhol` hai jisme Simi guest hai, aur `naach` bina guest ke. Dono compilation `party` par hain. Raju delete hota hai: uska album jaata hai, `naach` ka koi nahi, `dhol` ke paas Simi aur `party` hain. Simi bhi delete hoti hai: `dhol` jaata hai, aur khaali `party` uske saath.

**Kyun ye example?** Ek track pehle delete se bachta hai aur doosre par jaata hai.

### Brute force

Har delete ko apne special cases ki chain banao. Tab artist wala aur album wala code ek hi sawaal ka jawab do baar dete hain, aur jaldi hi alag alag.

### Optimal

Teen seedhi cheezein rakho: albums jinka owner hai ya nahi, tracks apne artists ke saath, aur catalogue jo dono ko rakhta hai. Delete sirf links kaatta hai. Phir ek private clean-up har track ko ek hi niyam se dekhta hai, jo nahi bache unhe compilations se hataata hai, aur isse khaali hua compilation hata deta hai. Nayi tarah ka delete bhi ise bina badle istemal karega.

```text
  Catalogue <#>----- artists, albums, tracks
                     (the only place that ends them)

    Artist <----- 0..1 owner ----- Album
      ^                             <>
      | 1..*                        | 0..*
      +---------- Track <-----------+
        by            on 1..* albums

  owner missing: the album is a compilation
  a Track lives while both 1..* ends hold
```

## Code likho

Ek `Catalogue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a · t) for a deletion hai aur extra space O(a · t) hai.

Aam galti: Album ko apne tracks delete karne dena jaise wo uske parts hon. Tab compilations mein aise tracks rehte hain jo hain hi nahi, ya wo chale jaate hain jinhe rehna tha.

**Pehle links kaato, phir ek niyam ko tay karne do ki kaun reh sakta hai.**
