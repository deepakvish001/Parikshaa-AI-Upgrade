Shared map mein parcel ka weight uske city ke total mein jodo, jab do threads ye kaam ek hi pal mein karte hain.

**`static void addParcel(ConcurrentHashMap<String, Integer> counts, String city, int weight)` likho.** Ye `city` ke total mein `weight` jodta hai. Jo city abhi map mein nahi hai wo `weight` se shuru hoti hai. Koi parcel khona nahi chahiye, tab bhi jab dono sorter threads ek saath wahi city book karein.

Iske aas paas ka program likha hua hai. Wo tumhe aisa map de sakta hai jo padhne mein dheema hai, taaki dono sorters tumhare method ke andar ek saath hon.
