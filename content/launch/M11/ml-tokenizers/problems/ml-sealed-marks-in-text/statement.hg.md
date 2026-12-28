Chitthiyan chhaantne wala office apne text mein **marks** lagata hai, `<end>` jaise chhote tukde jo model ko text ke baare mein kuch batate hain. Mark sealed hota hai: wo apne number wala ek token banta hai, aur uske letters aas paas ke letters se kabhi nahi milte. Baaki saara text hamesha ki tarah joins ki table se kaata jaata hai.

Har mark har text mein kaam nahi karta. `allowed[i]` 1 hai to mark $i$ yahan chalega. 0 hai to uske letters bhi baaki text jaise saade letters hain.

Text ko baayein se daayein padho:

1. Agar is jagah se ek ya zyada **allowed** marks shuru hote hain, to unmein se **sabse lamba** lo. Uska number likho aur theek uske baad se aage badho.
2. Agar yahan se koi allowed mark shuru nahi hota, to letter saada hai. Agli jagah par jao.

Jo saade letters saath khade hain, beech mein koi mark nahi, wo milkar ek piece hain. Har piece ko alag se `join_plain(codes, table)` kaatta hai, jo **starter mein taiyaar** hai: wo ek piece ke tokens ki list return karta hai.

**`encode_with_marks(text, marks, mark_ids, allowed, table)` likho.** `text` code points ka 1-D `int64` array hai. `marks` alag alag lambai ke 1-D `int64` arrays ki list hai, unmein bhi code points hain. `mark_ids` aur `allowed` `int64` arrays hain, har mark ka ek number, aur `table` shape `(m, 3)` ka `int64` array hai jiski rows `left, right, made` hain, upar wali row ka rank pehla. Saare tokens ka 1-D integer array text ke kram mein return karo. Marks kisi bhi kram mein aate hain, aur ek mark doosre ki shuruaat ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
