## Samasya

**Ek hi class ke objects ko ek taraf se jodo, aur dosti inhi links se padho.**

```text
Input                Output
7                    yes
follow anu bala      -
friends anu          yes
follow bala anu      bala
friends anu          anu
friends bala         yes
follow bala chitra   chitra
suggestions anu
```

Pehle follow ke baad `anu` ko koi wapas follow nahi karta. Doosra follow ek taraf ke do links ko dosti bana deta hai. `chitra` ko friend `bala` follow karta hai, isliye wo `anu` ko suggest hoti hai.

## Samasya samjho

- Follow ki disha hoti hai, isliye har insaan ko do lists chahiye: main kise follow karta hoon, aur mujhe kaun.
- Block uska hai jisne banaya, par wo dono ko rokta hai.
- Friends aur suggestions jawab hain, store karne wali baatein nahi.

> **Note:** Jo class khud se judi ho wo self-association hai. Ek class ke objects ek doosre ki private fields chhoo sakte hain.

## Hal tak pahuncho

### Example 1: teen padosi aur unki extra chaabiyan

Ira Jai ko chaabi deti hai aur Jai Ira ko: dono ko bharosa hai. Jai Kim ko bhi ek chaabi deta hai. Jab Ira apni chaabi wapas leti hai, to kisi ko "bharosa" list nahi kaatni padti. Phir se poochho, dono ke beech ek hi chaabi bachi hai, isliye bharosa khatam.

**Kyun ye example?** Ek badlav kaafi tha, kyunki doosri baat kabhi likhi hi nahi gayi thi.

### Brute force

Friends ki list bhi rakho. Tab `follow`, `unfollow` aur `block` ko use sudharna padega, har baar do objects mein. Ek galti ke liye chhah jagah.

### Optimal

`follow` aur `unfollow` ek link ke dono sire badalte hain. `block` block likhta hai aur dono taraf `unfollow` call karta hai, isliye koi aur method links nahi chhoota. `friends` following list ko filter karta hai. `suggestions` friends se un logon tak jaata hai jinhe wo follow karte hain, ginta hai aur sort karta hai.

```text
              follows
          +------------+
          | 0..*       |        stored:  following, followers, blocked
          v            |        derived: friends, suggestions
        Person --------+
          |   0..*
          +---- blocks ----> Person
```

## Code likho

Ek `Person` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a change, O(f·k) for suggestions, f friends and lists of k hai aur extra space O(k) hai.

Aam galti: `follow` mein sirf ye dekhna ki "kya maine use block kiya hai?". Blocked insaan apne baare mein yahi poochhta hai, kuch nahi paata, aur phir follow kar leta hai.

**Links store karo, aur jo unse nikalta hai use nikaalo.**
