## Samasya

**Har phone par dish ke theek wahi versions rakho jinhe kisi doosre maloom version ne dekha nahi hai.**

```text
Input           Output
10              0 paneer 1,0
2               1 paneer 1,0
edit 0 paneer   1 rajma 1,1
send 0 m1       0 dosa 2,0
get 1 m1        0 rajma 1,1 | dosa 2,0
edit 1 rajma    0 kofta 3,1
edit 0 dosa     0 kofta 3,1
send 1 m2
get 0 m2
edit 0 kofta
get 0 m1
```

`rajma` ke counts `1,1` hain aur `dosa` ke `2,0`. Dono ek ek jagah bade hain, isliye dono rehte hain, jab tak dono ko dekhne wala koi `kofta` nahi chunta.

## Samasya samjho

- Counts samay nahi hain. Wo batate hain ki version kin edits ke upar bana.
- "Ek hi samay" ka matlab bas itna hai ki kisi ko doosre ka pata nahi tha. Beech me kai ghante ho sakte hain.
- Phone khud nahi chunta. Insaan dono dishes dekh kar faisla karta hai, aur wo edit dono ko dhak leta hai.

> **Note:** Zyada se zyada `p` versions rakhe ja sakte hain: ek hi phone ke banaye 2 versions hamesha ek doosre ko jaante hain.

## Hal tak pahuncho

### Example 1: ek taraf zyada edits

Phone 0, 3 baar edit karta hai: `kofta`, counts `3,0`. Phone 1 bina network ke ek baar edit karta hai: `rajma`, counts `0,1`. Milne par `3,0` jagah 0 me bada hai aur `0,1` jagah 1 me. Dono rehte hain. Phone 0 ke agle edit ke counts `4,1` hain, aur wo dono se naya hai.

**Kyun ye example?** 3 edits, 1 edit ko nahi harate. Phone 1 wale ne `kofta` kabhi dekha hi nahi, isliye `rajma` ke khilaaf kisi ne faisla nahi kiya.

### Brute force

Har version me maloom edits ka poora set rakho. Ispar bharosa aasaan hai, par 2000 edits ke baad har message me 2000 tak numbers ki list hoti hai.

### Optimal

Ek phone ke edits kram me aate hain, isliye aakhri maloom edit ka number pehle ke sabka kaam karta hai. Set ki jagah `p` counts aa jaate hain. Jagah jagah milao, aur jab insaan faisla kare to har jagah ka sabse bada number lo.

## Code likho

Ek `Phone` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p³) per message at most hai aur extra space O(p²) per phone hai.

Aam galti: Baad ke samay ya bade jod wala version rakhna. Wo hamesha 1 jawab deta hai, aur chupchaap kisi ki mehnat phenk deta hai.

**Agar kisi version ko doosre ka pata nahi tha, to koi niyam nahi bata sakta ki sahi kaunsa hai, isliye dono rakho aur poocho.**
