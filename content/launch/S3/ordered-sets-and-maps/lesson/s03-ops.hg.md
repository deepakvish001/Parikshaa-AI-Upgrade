n keys wale container ke mukhya calls:

| Operation | C++ `set` / `map` | Java `TreeSet` / `TreeMap` | Cost |
|---|---|---|---|
| add | `s.insert(x).second`: naya ho to true | `s.add(x)`: naya ho to true | O(log n) |
| kya x hai? | `s.count(x)` | `s.contains(x)` | O(log n) |
| x hatao | `s.erase(x)`: kitne hataye | `s.remove(x)`: hataya to true | O(log n) |
| sabse chhota, sabse bada | `*s.begin()`, `*s.rbegin()` | `s.first()`, `s.last()` | C++ me O(1), Java me O(log n) |
| map: value rakho | `m[k] = v` | `m.put(k, v)` | O(log n) |
| map: value padho | `m.at(k)`, `m.find(k)` | `m.get(k)`, `m.getOrDefault(k, d)` | O(log n) |

Set har key ek baar rakhta hai. Map har key ki 1 value rakhta hai, aur 2nd assignment use badal deta hai. Khaali set par `*s.begin()` undefined behaviour hai aur `s.first()` `NoSuchElementException` phenkta hai, to pehle `empty()` ya `isEmpty()` check karo.

**Hal kiya udaharan 1: numbers ka set aur marks ka map.** 6 inserts ke baad 4 values bachti hain; 2 repeats "already there" batate hain. Loop 7 19 42 88 sorted print karta hai, jabki ve 42, 7, 19, 88 ke kram me aaye the. 42 ko 2nd baar erase karna "not there" batata hai, error nahi. Map me arjun ka 91 95 ban jaata hai, aur naam alphabetical kram me chhapte hain. Aakhri 2 lines C++ ka jaal dikhati hain: `count` bina jode padhta hai, par `marks["kabir"]` kabir ko 0 ke saath bana deta hai, to size 3 se 4 ho jaata hai. Java ka `get` kabhi nahi jodta; Java program `putIfAbsent` sirf wahi lines print karne ke liye bulata hai.
