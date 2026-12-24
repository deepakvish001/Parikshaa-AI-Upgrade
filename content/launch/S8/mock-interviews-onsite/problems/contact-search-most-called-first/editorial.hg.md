## Samasya

**Call counts rakho aur batao har prefix ke liye kaunsa contact suggest karna hai.**

```text
Input    Output
6        rani ravi -
C ravi
C rani
F ra
C ravi
F ra
F s
```

rani dictionary order se barabari jeetta hai, phir ravi 2 calls se aage hai, aur s se koi match nahi.

## Samasya samjho

- `C` event count badalta hai; `F` event sirf padhta hai.
- Best pehle calls se, phir naam se tay hota hai.
- Ek word poora naam bhi ho sakta hai aur lambe naam ka prefix bhi.

> **Note:** Design round me poochho ki kaunsa event zyada aata hai. Typing har letter par hoti hai, to search sasti honi chahiye.

## Hal tak pahuncho

### Example 1: ek raaste par ek update

mona ki 3 calls hain aur mohan ki 2. mohan ko ek call se uski 3 ho jaati hain. Prefixes m aur mo par dono barabar hain, aur mohan pehle aata hai, to wo jagah le leta hai. mon par kuch nahi badalta.

**Kyun ye example?** Isse dikhta hai ki sirf call hue naam ke apne prefixes badal sakte hain.

### Brute force

Dictionary rakho aur har search par saare naam dekho. 25000 contacts aur 25000 searches par ye 600 million se zyada comparisons hain.

### Optimal

Har prefix ko ek slot do jisme uska best naam ho. Counts kabhi ghat-te nahi, to jo naam best nahi tha wo tabhi best banega jab use hi call ho. Call par uska count badhao, phir uske prefixes par chalo, zyada se zyada 10, aur call wala naam upar rank kare to stored naam badlo. Search ek prefix dekhti hai.

## Code likho

Input padho, `contactSearch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:contact-search-most-called-fir-run]]

Time complexity O(q · L), L = 10 hai aur extra space O(q · L) hai.

Aam galti: best ko sirf strictly bade count par badalna, jo tie ka niyam todta hai.

**Jab scores sirf badhte hain, har prefix par winner taiyaar rakho.**
