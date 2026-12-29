**Zyada se zyada `⌊(n + d) / 2⌋` boxes chuno jinme milakar har kism ke kam se kam aadhe beads hon.** `n` boxes aur `d` kismein hain. Box `i` me kism `j` ke `b_{i,j}` beads hain.

- Har kism `j` ke liye chune boxes me `n` boxes ke kism `j` ke saare beads ka kam se kam aadha ho. 7 beads hon to kam se kam 4 chahiye, kyunki 3 aadhe se kam hai.
- Box poora lo ya chhod do.
- `⌊(n + d) / 2⌋` yaani `(n + d) / 2` neeche round kiya hua. Itne boxes hamesha kaafi hain.

Koi bhi sahi chunav chalega; sabse chhota hona zaroori nahi.

`pickBoxes(boxes, d)` likho (Python aur C me: `pick_boxes`) jo chune boxes ke numbers lautaye.
