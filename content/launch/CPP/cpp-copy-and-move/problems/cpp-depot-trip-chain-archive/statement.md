**Write the class `TripChain`**, a chain of trip stops. The program gives you `struct Node { int stop; Node* next; }`, which counts in `Node::alive` the nodes that exist now and in `Node::made` the nodes ever created. Your chain owns its nodes:

- `TripChain()`: empty.
- `void add(int stop)`: one new node at the end.
- `void dropFirst()`: destroys the first node; nothing on an empty chain.
- `int length() const`, `long long total() const` (sum of stops), `int first() const` (`-1` if empty).
- A **copy** (constructor or assignment) makes one new node per source stop. The chains are then independent, and the target's old nodes are destroyed.
- A **move** (constructor or assignment) creates no node. The target takes the source's nodes and destroys its old ones; the source becomes empty and reusable.
- Self-assignment, by copy or move, changes nothing and creates no node.
- A destroyed chain destroys all its nodes.

The program has `k` boards and an archive kept in a `std::vector<TripChain>`, and never calls `reserve`. **When the vector grows, no new node may be created for the chains already in it.**
