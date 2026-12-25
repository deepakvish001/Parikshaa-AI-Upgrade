Ek bade station par `n` points ped (tree) ki tarah jude hain. Point `1` entry gate hai. Baaki har point `i` tak theek ek pehle wale point `parent[i]` se pahunchte hain. Kisi point se seedhe jin points par jaate hain wo uske **aage ke raaste** hain. Jis point se aage koi raasta nahi wo exit hai.

Ek bheed gate se andar aati hai. Jis point se `c` raaste aage jaate hain, wahan ke log **bilkul barabar size** ke `c` groups me bant jaate hain, har raaste ke liye ek group.

**Wo sabse chhoti positive bheed batao jiske liye har jagah har batwara poore logon me ho.** Poora number print karo. Isme hazaron digits ho sakte hain.

Function `smallestCrowd(n, parent)` likho (Python aur C me: `smallest_crowd`) jo ye number lautaye: Python me poora number, baaki languages me uska decimal text.
