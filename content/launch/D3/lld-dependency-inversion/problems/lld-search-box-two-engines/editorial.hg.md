## Samasya

**Ek interface ko search box ke hisaab se banao aur do engines uske peeche lagao.**

```text
Input                  Output
8                      chai kadak
page chai 2 tea milk   route9
page kadak 1 tea       -
page route9 1 bus      5
box index 3
type tea
type bus
type t
calls
```

Do pages par tea hai aur ek par bus. Index ko ek lookup aur har dikhne wale title ka ek call chahiye, 3 aur 2, yaani 5. Ek letter wala word kisi se nahi poochta.

## Samasya samjho

- `titles(word, limit)` limit saath le jaata hai, kyunki usse calls bachana sirf engine ki class ke bas mein hai.
- Ids `IndexTitles` mein rehti hain, teen teen ke groups `ServerTitles` mein. Box ne dono ka naam nahi suna.
- Yaad rakhna box ka apna niyam hai, isliye ek baar likha hai aur har engine ke saath chalta hai.

> **Note:** Agar interface `WordIndex` ki nakal hota to server ko ids gadhni padti. Interface uska hona chahiye jo use istemal karta hai.

## Hal tak pahuncho

### Example 1: ek library jisme cricket par paanch pages hain

Limit 4 hai. `ServerTitles` ko group 0 mein teen aur group 1 mein do titles milte hain. Group chhota tha isliye ruk jaata hai, aur paanch mein se pehle chaar deta hai.

**Kyun ye example?** Loop do wajah se rukta hai, aur yahan dono ek saath sach hoti hain.

### Brute force

Sab kuch maango aur list box mein kaato. Titles sahi hain. Par ek word par 300 pages hon to `IndexTitles` chaar dikhane ke liye 301 calls karta hai.

### Optimal

Teen chhoti classes. Do ek ek engine ko jaanti hain aur uske jawab ko titles mein badalti hain, limit se aage kabhi nahi laati. Box source, limit, aakhri word aur uska jawab rakhta hai, aur copy deta hai.

```text
     SearchBox ---------> «interface» TitleSource
   type, switchTo         titles(word, limit)
                            ^          ^          ^
                            |          |          |
                    IndexTitles  ServerTitles  HouseTitles
                            |          |       (the program's)
                            v          v
                       WordIndex   PageServer
                  lookup, titleOf  query(word, page)
```

## Code likho

Ek `SearchBox` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit) calls for a new word hai aur extra space O(limit) hai.

Aam galti: Yaad rakhi list hi return kar dena. Lene wala use badal sakta hai, aur agli baar box wahi dikhata hai jo bacha.

**Jo class sawaal poochti hai, interface usi ke hisaab se bane.**
