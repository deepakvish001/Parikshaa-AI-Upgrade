Jis collection par loop chal raha hai usi me elements hatana ya jodna dono bhashaon ka purana bug hai.

**Java.** for-each loop ek chhupa iterator use karta hai. Uske andar `list.remove(...)` bulao, to agla step badlaav pakad leta hai aur throw karta hai:

```text
Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1095)
```

Isse bura, ye hamesha throw nahi karta. 2nd aakhri element hatane se loop bina error ke jaldi khatam ho jaata hai, aur aakhri element kabhi jaancha nahi jaata. Fix: explicit `Iterator` par `it.remove()`, ya `list.removeIf(x -> ...)` aur `map.entrySet().removeIf(...)`.

**C++.** `v.erase(it)` `it` ko invalid kar deta hai, aur us par `++it` UB hai. Niyam: `it = v.erase(it);`, us step me `++it` nahi, kyunki `erase` agle element ka iterator lautata hai. `map` aur `set` bhi aise hi chalte hain. Vector se kai elements hatane ke liye `v.erase(remove_if(...), v.end())` use karo.

**Loop ke dauraan badhna.** `push_back` vector ke saare elements ek bade block me le ja sakta hai. Tab usme har iterator, pointer aur reference invalid ho jaata hai. Index se loop karo, aur har step me `v.size()` phir padho. Java me jodne wala for-each loop bhi throw karta hai; index loop theek hai.
