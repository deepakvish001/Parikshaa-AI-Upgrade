## Samasya

**Picture ki jagah khade ho aur uski file sirf pehle show par load karo.**

```text
Input         Output
6             goa
file goa 40   goa 40
add goa       goa 40
name 1        goa
show 1
show 1
log
```

Pehla show loader se poochta hai aur 40 paata hai. Doosra show rakha hua 40 leta hai, isliye log mein goa ek baar hai.

## Samasya samjho

- Album ko ek `Picture` dikhti hai. Wo lazy aur plain mein farak nahi kar sakta.
- `name()` aur `isReady()` ka jawab file ke bina diya ja sakta hai, isliye wo load na karein.
- Loader 0 bhi de sakta hai, aur wo asli jawab hai.

> **Note:** Asli cheez jaisa hi interface rakhne wale stand-in ko proxy kehte hain. Ye lazy, yaani virtual, proxy hai.

## Hal tak pahuncho

### Example 1: school ke sports day ka album

Disk par run (8 KB) aur jump (0 KB) files hain aur dono jodi gayi hain. Log khaali hai. jump ko do baar dikhane par `jump 0` do baar aata hai aur load ek baar. run kabhi dikhi nahi, isliye kabhi load nahi hui.

**Kyun ye example?** Isme dono zaroori baatein dikhti hain: jo dikha nahi uska load nahi, aur size 0 wali file ka ek hi load.

### Brute force

File constructor mein load karo. Har size sahi hai, par hazaar pictures ka album kholna ab hazaar files ka intezaar karta hai, jabki log shayad das hi dekhein.

### Optimal

Object mein naam aur loader rakho. Saath mein ek nishaan bhi rakho ki file load hui ya nahi: khaali value ya boolean. `show()` nishaan dekhta hai, zaroorat ho to load karta hai, aur text banata hai. Album aur loader jaise the waise rehte hain; kab load karna hai ye faisla ek hi class mein hai.

```text
  Album ------> «interface» Picture
         0..*   name, show, isReady
                  ^            ^
                  |            |
            LazyPicture   PlainPicture (the program's)
                  |
                  | at the first show only
                  v
          «interface» Loader
              load(name)
```

## Code likho

Ek `LazyPicture` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call, with one load at the first show hai aur extra space O(1) hai.

Aam galti: Load nahi hua, ye batane ke liye `if size == 0` likhna. Size 0 wali file ke liye ye hamesha true rehta hai, aur har show disk phir padhta hai.

**Mehnga kaam tab karo jab pehli baar chahiye, aur kaam ho gaya ye baat nateeje se alag yaad rakho.**
