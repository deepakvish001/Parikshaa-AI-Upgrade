Aisa text encode karo jisme `<end>` jaise **marks** (special tokens) hain. Mark apne number wala ek token banta hai, aur uske letters aas paas ke letters se kabhi nahi milte. Baaki text joins table se kat ta hai.

`allowed[i]` 1 hai jab mark $i$ yahan ginta hai. 0 ho to uske letters aam text hain. Text baayein se daayein padho:

1. Is jagah se ek ya zyada **allowed** marks shuru hon, to unme **sabse lamba** lo. Uska number likho aur uske theek peeche se chalo.
2. Koi allowed mark yahan shuru nahi, to letter aam hai. Agli jagah par chalo.

Saath saath wale aam letters, jinke beech koi mark nahi, ek piece banate hain. Har piece ko alag `join_plain(codes, table)` kaat ta hai, jo **starter me ready** hai: ye ek piece ke tokens ki list deta hai.

**`encode_with_marks(text, marks, mark_ids, allowed, table)` likho.** `text` code points ka 1-D `int64` array hai. `marks` alag lengths ke code points wale 1-D `int64` arrays ki list hai, `mark_ids` aur `allowed` har mark ke ek number wale `int64` arrays, aur `table` `(m, 3)` shape ka `int64` array rows `left, right, made` ke saath, upar wali row rank me pehle. Saare tokens text ke order me **1-D integer array return karo**. Marks kisi bhi order me aate hain, aur ek mark doosre ki shuruaat ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
