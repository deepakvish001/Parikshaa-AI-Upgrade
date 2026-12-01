Tumhe strings ki list ko 1 string me badalna hai, bhejna hai, aur doosri taraf bilkul wahi list waapas paani hai. Pehla idea separator, jaise comma, se jodna hai. Ye tabhi toot jaata hai jab kisi string me comma ho: "dal, roti" 2 tukdon me waapas aata hai. Khaali string bhi aasaani se kho jaati hai. Koi kam dikhne wala separator chunna sirf problem ko khiskaata hai; kisi din data me wo character bhi hoga.

**Length prefix.** Har string ko uski length, ek `#`, phir khud string ki tarah likho:

| list | encoding |
|---|---|
| `chai` | `4#chai` |
| (khaali) | `0#` |
| `a#b` | `3#a#b` |
| `12#` | `3#12#` |

**Decode karne ke liye** index 0 se shuru karo. Pehle `#` tak digits padho: wo length hai. `#` chhodo. Theek utne characters lo, **chahe wo kuch bhi hon**, `#` ya digits bhi. Phir agli length unke theek baad shuru hoti hai. Decoder kabhi data me separator nahi dhoondhta, isliye data me kuch bhi ho sakta hai.

Length ke baad ka pehla `#` hamesha length khatam kyun karta hai? Kyunki decoder length sirf ek entry ki shuruaat me padhta hai, aur length sirf digits se bani hoti hai. "a#b" ke andar wala `#` kabhi marker nahi padha jaata: decoder pehle hi 3 characters lene ke liye gin chuka hai.

**Kharcha:** encoding aur decoding dono O(total length) hain. 10^6 tak lambi strings ke liye prefix har string par zyada se zyada 8 characters (7 digits aur `#`) jodta hai.

**Hal kiya udaharan 2.** Chennai ki ek canteen ka waiter kitchen ko 5 order notes bhejta hai: `chai`, ek khaali note, `a#b`, `12#` aur `dal, roti`. Program encoding print karta hai, use decode karta hai, aur jaanchta hai ki list waisi hi waapas aayi. Phir wo unhi notes ko commas se jodta hai aur phir se todta hai: 5 nahi, 6 tukde waapas aate hain, aur "dal, roti" 2 me kat jaata hai.

Dhyan do ki split khaali tukde rakhta hai. `chai` aur `a#b` ke beech ka khaali note comma split se sirf isliye bachta hai kyunki split haath se likha gaya. Java ka `split(",")` text ke aakhir ke khaali tukde gira deta hai, jo naive tareeke ka data khone ka ek aur raasta hai.

> **Note:** Kuch interviewers iski jagah escape character maangte hain: `#` ko `##` likho. Wo bhi chalta hai, par length prefix ko sahi likhna aur samjhana zyada aasaan hai.
