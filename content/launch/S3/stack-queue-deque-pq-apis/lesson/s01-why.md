Many problems touch only the ends of a collection. Undo takes back the **last** change. A ticket counter serves whoever came **first**. A hospital sees the **most urgent** patient, whenever they arrived.

You could build each with an array and a few indexes, but the standard libraries already give tested containers:

- a **stack** for "last in, first out";
- a **queue** for "first in, first out";
- a **deque** (say "deck") for both ends;
- a **priority queue** for "the best one next".

Each does its main job in O(1) or O(log n), and each sits inside bigger algorithms: a stack in DFS and bracket matching, a queue in BFS, a deque in sliding windows, a priority queue in Dijkstra and "k largest" tasks. This chapter covers the C++ names, the Java names, the defaults that differ between the 2 languages, and the traps.
