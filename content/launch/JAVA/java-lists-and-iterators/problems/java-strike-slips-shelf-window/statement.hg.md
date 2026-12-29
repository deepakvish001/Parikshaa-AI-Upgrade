`strike(part)` likho, jahan `part` records ki `LinkedList` ka `line.subList(l - 1, r)` hai; tumhare badlaav `line` ko badlein. Record book number hai, aur `0` **strike slip**.

Window par left se right ek baar chalo. Har strike slip par:
1. slip hatao;
2. slip ki jagah se theek pehle wala record, **window ke andar**, ho to hatao;
3. slip ke theek baad wala record, window ke andar, book ho to wo bhi hatao. Doosri slip ho to rahne do, wo agli baar.

Window ke bahar ke records kabhi mat chhedo. Phir bache hue par aage chalo.

Program har window ke baad poori row mein bache records, aur ant mein row print karta hai.
