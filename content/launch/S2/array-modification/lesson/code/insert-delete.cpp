#include <bits/stdc++.h>
using namespace std;

// The array has room for more; only the first `size` boxes are in use.
void insertAt(vector<int>& a, int& size, int pos, int value) {
    for (int i = size; i > pos; i--) a[i] = a[i - 1];   // shift right, from the end
    a[pos] = value;
    size++;
}

void deleteAt(vector<int>& a, int& size, int pos) {
    for (int i = pos; i < size - 1; i++) a[i] = a[i + 1];   // shift left, from pos
    size--;
}

void printUsed(const vector<int>& a, int size) {
    for (int i = 0; i < size; i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
}

int main() {
    vector<int> a(10);
    int size = 0;
    for (int x : {5, 8, 13, 21}) a[size++] = x;
    insertAt(a, size, 1, 6);
    printUsed(a, size);
    deleteAt(a, size, 3);
    printUsed(a, size);
    insertAt(a, size, size, 34);   // insert at the end: nothing to shift
    printUsed(a, size);
    return 0;
}
