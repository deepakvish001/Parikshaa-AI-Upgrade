A bus depot writes the stops of every trip as a chain of nodes. It has `k` boards and an archive of old chains.

**Write the class `TripChain`.** The program gives you `struct Node { int stop; Node* next; }`, which counts in `Node::alive` the nodes that exist now and in `Node::made` the nodes ever created. Your chain owns its nodes and offers:

- `TripChain()`: an empty chain.
- `void add(int stop)`: one new node at the end.
- `void dropFirst()`: destroys the first node; nothing happens on an empty chain.
- `int length() const`, `long long total() const` (sum of stops), `int first() const` (`-1` if empty).
- A **copy** (constructor or assignment) makes one new node per stop of the source. The two chains are then independent, and the old nodes of the target are destroyed.
- A **move** (constructor or assignment) creates no node. The target takes the source's nodes and destroys its old ones; the source becomes empty and can be used again.
- Assigning a chain to itself, by copy or by move, changes nothing and creates no node.
- A destroyed chain destroys all its nodes.

The program around the class keeps the archive in a `std::vector<TripChain>` and never calls `reserve`. **When the vector grows, no new node may be created for the chains already in it.**
